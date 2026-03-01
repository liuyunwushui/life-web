export interface LlmChatInput {
  prompt: string
  scene?: string
}

export interface LlmChatResult {
  text: string
}

const llmBaseUrl = process.env.NEXT_PUBLIC_LLM_BASE_URL || '/api'
const llmApiKey = process.env.NEXT_PUBLIC_LLM_API_KEY || ''

export async function chatWithLlm(input: LlmChatInput): Promise<LlmChatResult> {
  const response = await fetch(`${llmBaseUrl}/llm/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(llmApiKey ? { Authorization: `Bearer ${llmApiKey}` } : {}),
    },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error(`LLM request failed: ${response.status}`)
  }

  const data = (await response.json()) as { text?: string }
  return { text: data.text ?? '' }
}
