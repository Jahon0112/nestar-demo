import type { AppProps } from "next/app";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
// @ts-ignore
import { light } from "../scss/MaterialTheme";
import { useState } from "react";
import { ApolloProvider } from "@apollo/client/react/context/ApolloProvider";
import client from "@/apollo/client";
//@ts-ignore
import "../scss/app.scss";
//@ts-ignore
import "../scss/pc/main.scss";
//@ts-ignore
import "../scss/mobile/main.scss";

export default function App({ Component, pageProps }: AppProps) {
  // @ts-ignore
  const [theme, setTheme] = useState(createTheme(light));

  // Socket.io, Redux, Mui ...
  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ApolloProvider>
  );
  //material ui itegration uchun Material UI (MUI) integration bu tayyor dizaynli React komponentlari kutubxonasini (tugma, forma, kartochka va boshqalar) loyihaga ulash.
  //global integration uchun
}
