import { useFonts } from "@/src/assets/fonts";
import RootNavigator from "@/src/navigation/Index";

export default function Index() {
  const [fontsLoaded] = useFonts();

  if (!fontsLoaded) {
    return null;
  }
  return (
    <>
      <RootNavigator />
    </>
  );
}
