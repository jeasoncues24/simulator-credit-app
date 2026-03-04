import { Alert } from 'react-native';


interface CustomModalProps {
  title: string;
  description: string;
}

const CustomModal = ({ title, description }: CustomModalProps) => {
  return (
    Alert.alert(
      title,
      description
    )
  )
}

export default CustomModal