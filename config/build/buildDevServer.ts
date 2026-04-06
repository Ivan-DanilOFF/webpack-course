import type { Configuration } from "webpack-dev-server";
import type { BuildOptions } from "./types/types";

export const buildDevServer = (options: BuildOptions): Configuration => {
  return {
    port: options.port ?? 3000, // порт для dev-сервера
    open: true,
    historyApiFallback: true, // для SPA - все запросы возвращают index.html (только для дев сервера)
    hot: true, // включить горячую перезагрузку // плохо работает с React Fast Refresh, нужно использовать плагин @pmmmwh/react-refresh-webpack-plugin
  };
};
