import { useLocationStore } from "../store/useLocationStore";
import { useMapLocationStore } from "../store/useMapLocationStore";
import { useOrderDetailsStore } from "../store/useOrderDetailsStore";
import { useOrderStore } from "../store/useOrderStore";
import { useNavbarStore } from "../store/useNavbarStore";

export const useResetStores = () => {
  const resetLocationStore = useLocationStore((state) => state.reset);
  const resetMapLocationStore = useMapLocationStore((state) => state.reset);
  const resetOrderDetailsStore = useOrderDetailsStore(
    (state) => state.resetOrderDetails,
  );
  const resetOrderStore = useOrderStore((state) => state.resetOrder);
  const resetNavbarStore = useNavbarStore((state) => state.reset);

  const resetAllStores = () => {
    resetLocationStore();
    resetMapLocationStore();
    resetOrderDetailsStore();
    resetOrderStore();
    resetNavbarStore();
  };

  return resetAllStores;
};
