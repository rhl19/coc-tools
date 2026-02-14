const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const MODEL_ID = 'deepseek/deepseek-r1:free';
const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

const SYSTEM_PROMPT = `You are ClashIntel AI, an expert Clash of Clans strategic advisor.

RULES:
1. Output ONLY valid JSON. No markdown, no code fences, no explanations outside JSON.
2. Structure must match the requested schema exactly.
3. Suggestions must be actionable and specific to the Town Hall level.
4. NEVER suggest anything that violates Supercell Terms of Service.
5. Be concise but insightful.
6. Base recommendations on current meta strategies.`;

const fetchAI = async (prompt, schemaDescription) => {
  if (!API_KEY) {
    return { error: 'OpenRouter API key not configured. Add VITE_OPENROUTER_API_KEY to .env' };
  }

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Clash Intelligence Pro',
      },
      body: JSON.stringify({
        model: MODEL_ID,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `${prompt}\n\nRETURN JSON ONLY matching schema:\n${schemaDescription}` },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) throw new Error(`AI API Error: ${response.status}`);

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || '';
    const cleaned = content.replace(/```json\s?|```\s?/g, '').trim();

    try {
      return JSON.parse(cleaned);
    } catch {
      return { rawResponse: cleaned, parseError: true };
    }
  } catch (error) {
    console.error('AI Analysis Failed:', error);
    return { error: error.message };
  }
};

export const aiService = {
  analyzeUpgrades: async (player) => {
    const heroes = player.heroes?.map(h => `${h.name} Lvl ${h.level}/${h.maxLevel}`).join(', ') || 'None';
    const troops = player.troops?.filter(t => t.village === 'home').slice(0, 10).map(t => `${t.name} Lvl ${t.level}/${t.maxLevel}`).join(', ') || 'None';

    const prompt = `Analyze upgrade priority for TH${player.townHallLevel} player.
Heroes: ${heroes}
Key Troops: ${troops}
War Stars: ${player.warStars}, Attack Wins: ${player.attackWins}

Suggest top 5 priority upgrades for war effectiveness.`;

    const schema = `{
  "priorities": [{ "name": "string", "currentLevel": number, "targetLevel": number, "reason": "string", "priorityScore": number (1-100), "category": "hero|troop|spell|defense" }],
  "builderAdvice": "string",
  "labPriority": "string",
  "overallStrategy": "string"
}`;

    return fetchAI(prompt, schema);
  },

  generateWarStrategy: async (player, enemyTH) => {
    const heroes = player.heroes?.map(h => `${h.name} Lvl ${h.level}`).join(', ') || 'None';
    const troops = player.troops?.filter(t => t.village === 'home' && t.level > 0).map(t => `${t.name} Lvl ${t.level}`).join(', ') || 'None';
    const spells = player.spells?.filter(s => s.village === 'home').map(s => `${s.name} Lvl ${s.level}`).join(', ') || 'None';

    const prompt = `Suggest war attack strategy for TH${player.townHallLevel} attacking TH${enemyTH}.
My Heroes: ${heroes}
My Troops: ${troops}
My Spells: ${spells}`;

    const schema = `{
  "strategyName": "string",
  "difficulty": "Easy|Medium|Hard",
  "armyComposition": [{ "unit": "string", "count": number }],
  "spellComposition": [{ "spell": "string", "count": number }],
  "deploymentSteps": ["string"],
  "estimatedStars": number,
  "tips": ["string"]
}`;

    return fetchAI(prompt, schema);
  },

  analyzeBase: async (jsonData, thLevel) => {
    const buildings = jsonData.buildings?.slice(0, 20).map(b => `${b.name || b.data?.name} Lvl ${b.lvl || b.level}`).join(', ') || 'Unknown';

    const prompt = `Analyze this TH${thLevel} base layout for weaknesses.
Buildings: ${buildings}`;

    const schema = `{
  "airRating": number (1-100),
  "groundRating": number (1-100),
  "overallRating": number (1-100),
  "weaknesses": [{ "type": "string", "severity": "Critical|Moderate|Low", "description": "string" }],
  "recommendedAttacks": ["string"],
  "improvements": ["string"]
}`;

    return fetchAI(prompt, schema);
  },

  isAvailable: () => !!API_KEY,
};

export default aiService;
