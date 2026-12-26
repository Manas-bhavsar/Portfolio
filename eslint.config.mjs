import nextConfig from 'eslint-config-next'

export default [
  ...nextConfig,
  {
    // Additional ignores on top of what eslint-config-next already ignores
    ignores: [
      'node_modules/**',
      '.kiro/**',
      'docs/**',
      '*.config.*',
    ],
  },
]
