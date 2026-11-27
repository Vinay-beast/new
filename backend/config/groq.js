// Keep every agent on the same model; Render can override it without code edits.
const model = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';

module.exports = {
    model,
    response_format: { type: 'json_object' },
    ...(model.startsWith('openai/gpt-oss-') ? { reasoning_effort: 'low' } : {}),
};
