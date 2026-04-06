import type { ModuleOptions } from "webpack";
import type { BuildOptions } from "./types/types.ts";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import ReactRefreshTypescript from "react-refresh-typescript";
import { buildBabelLoader } from "./babel/buildBabelLoader";

export const buildLoaders = (options: BuildOptions): ModuleOptions["rules"] => {
  const isDev = options.mode === "development";
  const assetLoader = {
    test: /\.(png|jpg|jpeg|gif)$/i,
    type: "asset/resource",
  };

  const svgrLoader = {
    test: /\.svg$/i,
    use: [
      {
        loader: "@svgr/webpack",
        options: {
          icon: true,
          svgoConfig: {
            plugins: [
              {
                name: "convertColors",
                params: {
                  currentColor: true,
                },
              },
            ],
          },
        },
      },
    ],
  };

  const scssLoaderWithModules = {
    test: /\.module\.s[ac]ss$/i,
    use: [
      "style-loader",
      {
        loader: "css-loader",
        options: {
          modules: {
            localIdentName: isDev ? "[path][name]__[local]" : "[hash:base64:8]", // в продакшене используем короткие хэши для классов
          },
          esModule: false,
        },
      },
      "sass-loader",
    ],
  };

  const scssLoaderRegular = {
    test: /\.s[ac]ss$/i,
    exclude: /\.module\.s[ac]ss$/i,
    use: [
      isDev ? "style-loader" : MiniCssExtractPlugin.loader,
      "css-loader",
      "sass-loader",
    ],
  };

  const cssLoader = {
    test: /\.css$/i,
    use: [isDev ? "style-loader" : MiniCssExtractPlugin.loader, "css-loader"],
  };

  const tsLoader = {
    test: /\.tsx?$/,
    exclude: /node_modules/,
    use: [
      {
        loader: "ts-loader",
        options: {
          transpileOnly: true, // отключаем проверку типов для ускорения сборки
          getCustomTransformers: () => ({
            before: [isDev && ReactRefreshTypescript()].filter(Boolean), // добавляем плагин для горячей перезагрузки в режиме разработки
          }),
        },
      },
    ],
  };

  const babelLoader = buildBabelLoader(options);

  return [
    assetLoader,
    scssLoaderWithModules,
    scssLoaderRegular,
    cssLoader,
    //tsLoader,
    babelLoader,
    svgrLoader,
  ];
};
