import type { Configuration } from "webpack";
import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import type { BuildOptions } from "./types/types";
import { buildPlugins } from "./buildPlugins";
import { buildLoaders } from "./buildLoaders";
import { buildResolvers } from "./buildResolvers";
import { buildDevServer } from "./buildDevServer";


export const buildWebpack = (options: BuildOptions): Configuration => {
  const { mode, paths } = options;
  const isDev = mode === "development";
  return {
    mode: mode ?? "development", // режим разработки
    entry: paths.entry, // точка входа в приложение
    output: {
      path: paths.output, // папка для сборки
      filename: "[name].[contenthash].js", // имя итогового файла
      clean: true, // очищать папку build перед каждой сборкой
    },
    plugins: buildPlugins(options), // плагины для расширения функционала Webpack
    module: {
      rules: buildLoaders(options), // правила для обработки разных типов файлов
    },
    resolve: buildResolvers(options),
    devtool: isDev ? "inline-source-map" : "source-map", // для удобства отладки
    devServer: isDev ? buildDevServer(options) : undefined, // запускать dev-сервер только в режиме разработки
  };
};
