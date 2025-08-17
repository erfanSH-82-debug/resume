import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";


export const useTheme = () => {
    const context = useContext(ThemeContext)

    return context
}