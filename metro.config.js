import { resolve } from 'node:path'
import { createRequire } from 'node:module'
import { getDefaultConfig, mergeConfig } from '@react-native/metro-config'
import { withOxc } from '@luas10c/oxc-react-native/metro'
import { withUniwindConfig } from 'uniwind/metro'

const workspaceRoot = import.meta.dirname

const require = createRequire(import.meta.url)
const defaults = getDefaultConfig(import.meta.dirname)

const config = {
  projectRoot: import.meta.dirname,
  watchFolders: [workspaceRoot],
  transformer: {
    babelTransformerPath: require.resolve('@luas10c/react-native-svg-transformer/metro')
  },
  resolver: {
    blockList: /[/\\]@react-native[/\\]gradle-plugin[/\\]shared[/\\]build[/\\].*/,
    assetExts: defaults.resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...defaults.resolver.sourceExts, 'svg'],
    nodeModulesPaths: [
      resolve(import.meta.dirname, 'node_modules')
    ]
  }
}

export default withOxc(withUniwindConfig(
  mergeConfig(getDefaultConfig(import.meta.dirname), config),
  { cssEntryFile: './src/globals.css' }
), {
  platform: ['android', 'ios'],
  flow: { enabled: true, enums: true },
  typescript: true,
  jsx: { runtime: 'automatic', development: true },
  refresh: true,
  sourceMaps: true,
  reactCompiler: true
})
