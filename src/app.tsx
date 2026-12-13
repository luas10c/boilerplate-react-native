import { View, Text } from 'react-native'

import EyeIcon from './assets/eye.svg'

export function App() {
  return (
    <View className="flex-1 items-center justify-center bg-amber-200">
      <EyeIcon />
      <View className="items-center justify-center">
        <Text className="font-medium text-2xl">Hello, World!</Text>
      </View>
    </View>
  )
}
