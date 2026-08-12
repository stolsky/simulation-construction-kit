import { Assets, Sprite } from "pixi.js"

import { type TPixiRenderer, PixiTask } from "../main"


class TestTask extends PixiTask {

    private bunny: Sprite = new Sprite()

    protected update = (delta_time: number) => {
        this.bunny.rotation += 0.1 * delta_time
    }

    protected render = () => {}

    init = async (application: TPixiRenderer) => {   
        const texture = await Assets.load("https://pixijs.com/assets/bunny.png")
        this.bunny = new Sprite(texture)
        const app = application.get_renderer()
        app.stage.addChild(this.bunny)
        this.bunny.anchor.set(0.5)
        this.bunny.x = app.screen.width / 2
        this.bunny.y = app.screen.height / 2
    }
    
}

export default TestTask
