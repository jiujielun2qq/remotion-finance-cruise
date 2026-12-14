import React from 'react'
import {Composition,registerRoot} from 'remotion'
import {Scene} from './Scene'
registerRoot(()=> <Composition id="Cruise" component={Scene} width={720} height={1280} fps={60} durationInFrames={360}/>)
