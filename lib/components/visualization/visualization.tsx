import type { ITask } from "../../renderer/types.ts"

import Panel from "../panel/panel.tsx"
import Canvas from "./canvas.tsx"


export default (props: {
    title?: string,
    width?: number,
    height?: number,
    task: ITask
}) => {
    const width = props?.width || 800
    const height = props?.height || 600
    return (
        <Panel
            height={height}
            title={props?.title}
            width={width}
        >
            <Canvas
                height={height}
                task={props.task}
                width={width}
            />
        </Panel>
    )
}