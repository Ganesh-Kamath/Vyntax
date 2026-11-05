import { MisconceptionTag } from '../../../types/question';
import { ConceptRepairDrill } from './types';
import {
  assignmentVsComparisonDrill,
  stringVsNumberDrill,
  inputIsStringDrill,
  conditionBoundaryDrill,
  precedenceConfusionDrill,
  variableValueConfusionDrill,
  syntaxErrorDrill,
  indentationErrorDrill,
  wrongOperatorDrill,
  booleanLogicConfusionDrill,
  wrongTypeDrill,
  offByOneDrill,
  loopExecutionConfusionDrill
} from './drills';

export * from './types';
export * from './drills';

export const REPAIR_DRILLS: Record<MisconceptionTag, ConceptRepairDrill> = {
  ASSIGNMENT_VS_COMPARISON: assignmentVsComparisonDrill,
  STRING_VS_NUMBER: stringVsNumberDrill,
  INPUT_IS_STRING: inputIsStringDrill,
  CONDITION_BOUNDARY: conditionBoundaryDrill,
  PRECEDENCE_CONFUSION: precedenceConfusionDrill,
  VARIABLE_VALUE_CONFUSION: variableValueConfusionDrill,
  SYNTAX_ERROR: syntaxErrorDrill,
  INDENTATION_ERROR: indentationErrorDrill,
  WRONG_OPERATOR: wrongOperatorDrill,
  BOOLEAN_LOGIC_CONFUSION: booleanLogicConfusionDrill,
  WRONG_TYPE: wrongTypeDrill,
  OFF_BY_ONE: offByOneDrill,
  LOOP_EXECUTION_CONFUSION: loopExecutionConfusionDrill
};

export const ALL_REPAIR_DRILLS: ConceptRepairDrill[] = [
  assignmentVsComparisonDrill,
  stringVsNumberDrill,
  inputIsStringDrill,
  conditionBoundaryDrill,
  precedenceConfusionDrill,
  variableValueConfusionDrill,
  syntaxErrorDrill,
  indentationErrorDrill,
  wrongOperatorDrill,
  booleanLogicConfusionDrill,
  wrongTypeDrill,
  offByOneDrill,
  loopExecutionConfusionDrill
];

export const getRepairDrillByTag = (tag: string): ConceptRepairDrill => {
  const normalizedTag = (tag.toUpperCase().replace(/\s+/g, '_')) as MisconceptionTag;
  return REPAIR_DRILLS[normalizedTag] || REPAIR_DRILLS.ASSIGNMENT_VS_COMPARISON;
};
