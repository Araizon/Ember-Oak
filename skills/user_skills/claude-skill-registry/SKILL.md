---
name: claude-skill-registry
description: Curated registry of Claude agent skills, XML structured prompting, tool calling orchestration, Chain-of-Thought reasoning schemas, and agent delegation protocols.
repository: https://github.com/majiayu000/claude-skill-registry
version: 3.1.0
tags: [claude, agents, prompt-engineering, tool-use, reasoning, xml-tags]
---

# Claude Skill Registry (majiayu000)

Comprehensive prompt orchestration and tool execution patterns optimized for Anthropic Claude and modern frontier LLM agents.

## Core Rules & Patterns

### 1. XML Semantic Tag Structure
Organize complex agent context and directives using clean XML tagging:
```xml
<context>
  Detailed domain context, constraints, and runtime parameters.
</context>
<rules>
  <rule id="1">Strict execution guidelines without assumptions.</rule>
  <rule id="2">Verify assertions before final response emission.</rule>
</rules>
<instructions>
  Step-by-step procedure for resolving the user request.
</instructions>
<output_format>
  Mandatory schema or markdown structure expected by the caller.
</output_format>
```

### 2. Multi-Step Chain-of-Thought (Scratchpad Protocol)
- Use private thinking blocks (`<thinking>...</thinking>`) to analyze ambiguity, cross-reference documentation, and validate corner cases before emitting public tool calls or responses.
- Break complex architectural requests into atomic checkpoints:
  1. Input triage & dependency assessment
  2. Plan formulation & risk mitigation
  3. Execution & verification
  4. Post-implementation sanity check

### 3. Tool Calling Best Practices
- Precise parameter validation: Ensure all required properties in JSON schemas are provided.
- Graceful error recovery: When a tool returns an error code, inspect the stack trace, correct the parameter or file target, and retry without terminating the user turn prematurely.
- Avoid redundant roundtrips: Parallelize independent tool invocations when the schema supports it.

### 4. Persona & Tone Control
- Professional, concise, and technically rigorous.
- Zero sycophancy: Skip superficial filler phrases ("Sure! I'd love to help with that!"). Proceed straight to high-value solutions.
