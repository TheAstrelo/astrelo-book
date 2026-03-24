import { useMDXComponents as getThemeComponents } from 'nextra-theme-docs'
import { PipelineFlow } from './components/PipelineFlow'
import { FormulaBlock } from './components/FormulaBlock'
import { DataFlowAnimation } from './components/DataFlowAnimation'

const themeComponents = getThemeComponents()

export function useMDXComponents(components) {
  return {
    ...themeComponents,
    PipelineFlow,
    FormulaBlock,
    DataFlowAnimation,
    ...components,
  }
}
