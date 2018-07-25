const webpack = require('webpack');

exports.devServer = function (options) {
    return {
        watchOptions: {
            aggregateTimeout: 300,
            poll: 1000
        },
        devServer: {
            historyApiFallback: true,
            hot: true,
            inline: true,
            stats: 'errors-only',
            host: options.host,
            port: options.port
        },
        plugins: [
            new webpack.HotModuleReplacementPlugin({
                multiStep: true
            })
        ]
    }
};

exports.setupCSS = function (paths) {
    return {
        loaders: [
            {
                test: /\.css$/,
                loaders: ['style', 'css'],
                include: paths
            }
        ]
    };
}