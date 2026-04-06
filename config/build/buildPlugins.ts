import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import webpack, { DefinePlugin, type Configuration } from "webpack";
import type { BuildOptions } from "./types/types.ts";
import ForkTsCheckerWebpackPlugin from "fork-ts-checker-webpack-plugin";
import ReactRefreshWebpackPlugin from "@pmmmwh/react-refresh-webpack-plugin";
import CopyPlugin from "copy-webpack-plugin";
import path from "node:path";

const { ProgressPlugin } = webpack;

export const buildPlugins = ({
  mode,
  paths,
  analyzer,
  platform,
}: BuildOptions): Configuration["plugins"] => {
  const isDev = mode === "development";
  const isProd = mode === "production";
  const plugins: Configuration["plugins"] = [
    new HtmlWebpackPlugin({
      template: paths.html, // шаблон для генерации HTML-файла
      favicon: path.resolve(paths.public, "favicon.ico"), // добавляем фавикон
    }),
    new DefinePlugin({
      __PLATFORM__: JSON.stringify(platform),
      __ENV__: JSON.stringify(mode), // определяем глобальную константу для платформы
    }),
    new ForkTsCheckerWebpackPlugin(), // для проверки типов в отдельном процессе (ускоряет сборку)
    new ReactRefreshWebpackPlugin(), // для горячей перезагрузки React-компонентов в режиме разработки
  ];
  if (isDev) {
    plugins.push(new ProgressPlugin()); // отображать прогресс сборки (медленный)
  }
  if (isProd) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: "css/[name].[contenthash:8].css", // имя итогового CSS-файла
        chunkFilename: "css/[name].[contenthash:8].css", // имя для чанков CSS
      }),
      new CopyPlugin({
        patterns: [{
          from:  path.resolve(paths.public, 'locales'), to: path.resolve(paths.output, 'locales')
        }],
      }),
    );
  }
  if (analyzer) {
    plugins.push(new BundleAnalyzerPlugin());
  }

  return plugins;
};
