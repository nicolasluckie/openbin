import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { defaultSettingsMiddleware, type LanguageModel, wrapLanguageModel } from 'ai';
import type { AiProviderConfig } from './aiCaller.js';
import { AiAnalysisError } from './aiErrors.js';

/**
 * Create a Vercel AI SDK LanguageModel from a per-user AiProviderConfig.
 *
 * Called on every request — SDK provider factories are cheap config objects
 * (no connection pooling), so per-request instantiation is correct and safe.
 */
export function createSdkModel(config: AiProviderConfig, customFetch?: typeof globalThis.fetch): LanguageModel {
  switch (config.provider) {
    case 'openai': {
      const provider = createOpenAI({
        apiKey: config.apiKey,
        baseURL: config.endpointUrl ?? undefined,
        fetch: customFetch,
      });
      return provider(config.model);
    }
    case 'anthropic': {
      const provider = createAnthropic({
        apiKey: config.apiKey,
        baseURL: config.endpointUrl ?? undefined,
        fetch: customFetch,
      });
      return provider(config.model);
    }
    case 'gemini': {
      const provider = createGoogleGenerativeAI({
        apiKey: config.apiKey,
        baseURL: config.endpointUrl ?? undefined,
        fetch: customFetch,
      });
      return provider(config.model);
    }
    case 'openai-compatible': {
      if (!config.endpointUrl) {
        throw new AiAnalysisError('NETWORK_ERROR', 'endpointUrl is required for openai-compatible provider');
      }
      // AI_STRUCTURED_OUTPUTS=true enables server-side JSON schema enforcement
      // (response_format: json_schema). Needed for reasoning models (e.g. gemma,
      // qwen3) whose free-form JSON output does not match the schema. Off by
      // default because some OpenAI-compatible gateways reject json_schema.
      const provider = createOpenAICompatible({
        name: 'openai-compatible',
        baseURL: config.endpointUrl,
        apiKey: config.apiKey,
        fetch: customFetch,
        supportsStructuredOutputs: process.env.AI_STRUCTURED_OUTPUTS === 'true',
      });
      const model = provider(config.model);
      // AI_REASONING_EFFORT (e.g. 'none') is passed through as reasoning_effort,
      // which Ollama's OpenAI-compatible endpoint honors for disabling chain-of-
      // thought on reasoning models like gemma4/qwen3 (native think=false is ignored there).
      const reasoningEffort = process.env.AI_REASONING_EFFORT;
      if (!reasoningEffort) return model;
      return wrapLanguageModel({
        model,
        middleware: defaultSettingsMiddleware({
          settings: { providerOptions: { openaiCompatible: { reasoningEffort } } },
        }),
      });
    }
    default:
      throw new AiAnalysisError('PROVIDER_ERROR', `Unknown provider: ${(config as AiProviderConfig).provider}`);
  }
}
