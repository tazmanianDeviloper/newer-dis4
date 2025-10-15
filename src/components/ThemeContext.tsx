import {createContext} from "react";
import type {ThemeTypes} from "../types.ts";

export const ThemeContext = createContext<ThemeTypes|null>(null);