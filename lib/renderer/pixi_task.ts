import { type TPixiRenderer } from "./pixi_renderer.ts"
import { Task } from "./task.ts"


abstract class PixiTask extends Task {
    abstract init: (application: TPixiRenderer) => Promise<void>
}

export {
    PixiTask
}