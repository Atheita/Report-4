import React from 'react';
import { DiagramId } from '../../data/sarSlides';
import { RadarClutterDiagram } from './RadarClutterDiagram';
import { NoiseVsClutterDiagram } from './NoiseVsClutterDiagram';
import { ClutterTypesDiagram } from './ClutterTypesDiagram';
import { TextureComparisonDiagram } from './TextureComparisonDiagram';
import { SignalLevelsChartDiagram } from './SignalLevelsChartDiagram';
import { BriefFlowchartDiagram } from './BriefFlowchartDiagram';
import { PaperLogicFlowchartDiagram } from './PaperLogicFlowchartDiagram';
import { SimulationThresholdVisual } from './SimulationThresholdVisual';
import { SummaryChecklistVisual } from './SummaryChecklistVisual';

export const SlideDiagramRouter: React.FC<{ diagram: DiagramId }> = ({ diagram }) => {
  switch (diagram) {
    case 'radar-clutter':
      return <RadarClutterDiagram />;
    case 'noise-vs-clutter':
      return <NoiseVsClutterDiagram />;
    case 'clutter-types':
      return <ClutterTypesDiagram />;
    case 'texture-comparison':
      return <TextureComparisonDiagram />;
    case 'signal-levels':
      return <SignalLevelsChartDiagram />;
    case 'brief-flowchart':
      return <BriefFlowchartDiagram />;
    case 'paper-logic':
      return <PaperLogicFlowchartDiagram />;
    case 'simulation-threshold':
      return <SimulationThresholdVisual />;
    case 'summary-checklist':
      return <SummaryChecklistVisual />;
  }
};
