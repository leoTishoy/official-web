/** @type {import('postcss-load-config').Config} */
module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 16,
      unitPrecision: 6,
      propList: ['*'],
      selectorBlackList: [],
      replace: true,
      mediaQuery: true,
      minPixelValue: 2,
      exclude: /node_modules/i,
    },
  },
};
