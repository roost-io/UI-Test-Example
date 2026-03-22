# Systematic Multi-Path Exploration Report

## Website: {result.site_url}
- **Analysis Date:** {result.analysis_timestamp}
- **Site Type:** {result.site_type}
- **Category:** {result.site_category}
- **Methodology:** Systematic Multi-Path Interactive Exploration
- **Confidence Score:** {result.confidence_score:.2f}

## Exploration Summary
- **Pages Explored:** {result.dom_analysis.get('pages_explored', 'N/A')}
- **Total Interactions:** {result.dom_analysis.get('total_interactions', 'N/A')}
- **Workflows Discovered:** {result.dom_analysis.get('workflows_discovered', 'N/A')}
- **Status:** {result.dom_analysis.get('status', 'unknown')}

## Discovered Workflows
{chr(10).join(f"### {i+1}. {workflow.get('workflow_type', 'Unknown Workflow')}" + chr(10) +
             f"- **Path:** {' → '.join(workflow.get('path', []))}" + chr(10) +
             f"- **Priority:** {workflow.get('scenario_priority', 'unknown')}" + chr(10) +
             f"- **Description:** {workflow.get('description', 'No description')}" + chr(10)
             for i, workflow in enumerate(result.user_journeys))}

## Generated Test Scenarios
{chr(10).join(f"### {i+1}. {scenario.get('scenario_name', 'Unnamed Scenario')}" + chr(10) +
             f"- **Type:** {scenario.get('test_type', 'unknown')}" + chr(10) +
             f"- **Priority:** {scenario.get('priority', 'unknown')}" + chr(10) +
             f"- **Based on Real Interactions:** {scenario.get('workflow_discovered', False)}" + chr(10) +
             f"- **Steps:** {len(scenario.get('detailed_steps', []))}" + chr(10)
             for i, scenario in enumerate(result.proposed_scenarios))}

## Key Features
- ✅ **Real Interaction Data**: All scenarios based on actual clicking and exploration
- ✅ **Systematic Coverage**: Multi-path exploration for comprehensive workflow discovery  
- ✅ **Embedded Selectors**: Real captured selectors integrated into scenarios
- ✅ **Workflow Patterns**: Automatic detection of common user journey types
- ✅ **Confidence Scoring**: Each selector includes confidence metrics from capture
