import { Composition } from "remotion";
import { MockupSitio, DURACION_S } from "./MockupSitio";

export const FPS = 30;

export const Raiz = () => (
  <Composition id="muestra-sitio" component={MockupSitio} durationInFrames={Math.round(DURACION_S * FPS)} fps={FPS} width={1920} height={1080} />
);
