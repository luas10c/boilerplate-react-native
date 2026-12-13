import { View, ViewProps } from 'react-native'

export default function SvgMock(props: ViewProps) {
  return <View {...props} testID="svg-mock" />
}
