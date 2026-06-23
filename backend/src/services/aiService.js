import { GoogleGenerativeAI } from '@google/generative-ai';
import OpenAI from 'openai';

function buildContext(analysis) {
  return JSON.stringify(
    {
      profile: analysis.profile,
      languages: analysis.technologyAnalysis.languages,
      skills: analysis.technologyAnalysis.skills,
      topRepos: analysis.repositories.slice(0, 10),
      consistency: analysis.codingConsistency,
      quality: analysis.projectQuality,
      personality: analysis.developerPersonality,
      repoIntel: analysis.repositoryIntelligence,
    },
    null,
    2
  );
}

async function callGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;

  const genAI = new GoogleGenerativeAI(key);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
  const result = await model.generateContent(prompt);
  return result.response.text();
}

async function callOpenAI(prompt) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;

  const openai = new OpenAI({ apiKey: key });
  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
  });
  return completion.choices[0]?.message?.content;
}

async function callAI(prompt) {
  try {
    const gemini = await callGemini(prompt);
    if (gemini) return gemini;
  } catch (err) {
    console.warn('Gemini failed:', err.message);
  }

  try {
    const openai = await callOpenAI(prompt);
    if (openai) return openai;
  } catch (err) {
    console.warn('OpenAI failed:', err.message);
  }

  return null;
}

function parseJSON(text) {
  if (!text) return null;
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

function fallbackCareerPrediction(analysis) {
  const role = analysis.developerPersonality.primaryRole;
  const langs = analysis.technologyAnalysis.languages.slice(0, 3).map((l) => l.name).join(', ');
  const exp = analysis.profile.experienceYears;

  let level = 'Junior';
  if (exp >= 5) level = 'Senior';
  else if (exp >= 2) level = 'Mid-level';

  return {
    currentLevel: `${level} ${role}`,
    potentialCareer: role.includes('Full') ? 'Backend Engineer' : 'Full Stack Engineer',
    reason: `Strong work in ${langs || 'multiple technologies'} with ${exp} years on GitHub.`,
    strongestSkills: Object.values(analysis.technologyAnalysis.skills).flat().slice(0, 5),
    weakestSkills: ['Testing practices', 'Cloud deployments'],
    recommendedLearning: ['System design', 'Cloud architecture (AWS/GCP)', 'Automated testing'],
  };
}

function fallbackPortfolio(analysis) {
  const skills = Object.values(analysis.technologyAnalysis.skills).flat().slice(0, 6).join(', ');
  const role = analysis.developerPersonality.primaryRole;
  const repos = analysis.repositoryIntelligence.mostPopular?.name || 'open source projects';

  return {
    aboutMe: `I am a ${role} with expertise in ${skills || 'modern web technologies'}. With ${analysis.profile.experienceYears} years on GitHub, I build impactful software and contribute to projects like ${repos}.`,
    skills: analysis.technologyAnalysis.skills,
    projects: analysis.repositories.slice(0, 5).map((r) => ({
      name: r.name,
      description: r.description || `${r.language} project with ${r.stars} stars`,
      url: r.htmlUrl,
    })),
    achievements: [
      `${analysis.profile.publicRepos} public repositories`,
      `${analysis.repositoryIntelligence.mostPopular?.stars || 0} stars on top project`,
      `${analysis.codingConsistency.score}/100 consistency score`,
    ],
  };
}

function fallbackStrengthsWeaknesses(analysis) {
  const strengths = [];
  const weaknesses = [];

  if (analysis.codingConsistency.score >= 70) strengths.push('Consistent contributor');
  if (analysis.projectQuality.breakdown.documentation >= 60) strengths.push('Good documentation practices');
  if (analysis.repositoryIntelligence.mostPopular?.stars > 10) strengths.push('Strong project ownership');
  if (Object.keys(analysis.technologyAnalysis.skills).length >= 3) strengths.push('Versatile tech stack');

  if (analysis.projectQuality.breakdown.testing < 50) weaknesses.push('Limited testing practices');
  if (!analysis.technologyAnalysis.skills.DevOps?.length) weaknesses.push('Few cloud deployments');
  if (analysis.repositoryIntelligence.deadProjects.length > 3) weaknesses.push('Several inactive projects');

  return {
    strengths: strengths.length ? strengths : ['Active GitHub presence', 'Diverse project portfolio'],
    weaknesses: weaknesses.length ? weaknesses : ['Room for growth in testing', 'Could expand DevOps skills'],
  };
}

export async function generateAIInsights(analysis) {
  const context = buildContext(analysis);

  const careerPrompt = `Analyze this GitHub developer profile data and respond ONLY with valid JSON:
{
  "currentLevel": "e.g. Junior Full Stack Developer",
  "potentialCareer": "e.g. Backend Engineer",
  "reason": "brief explanation",
  "strongestSkills": ["skill1", "skill2"],
  "weakestSkills": ["skill1", "skill2"],
  "recommendedLearning": ["path1", "path2"]
}

Profile data:
${context}`;

  const portfolioPrompt = `Generate a professional portfolio from this GitHub data. Respond ONLY with valid JSON:
{
  "aboutMe": "2-3 sentence professional bio",
  "skills": { "Frontend": [], "Backend": [] },
  "projects": [{ "name": "", "description": "", "url": "" }],
  "achievements": ["achievement1"]
}

Profile data:
${context}`;

  const swPrompt = `Analyze strengths and weaknesses for a recruiter. Respond ONLY with valid JSON:
{
  "strengths": ["strength1", "strength2", "strength3"],
  "weaknesses": ["weakness1", "weakness2"]
}

Profile data:
${context}`;

  const [careerRaw, portfolioRaw, swRaw] = await Promise.all([
    callAI(careerPrompt),
    callAI(portfolioPrompt),
    callAI(swPrompt),
  ]);

  const careerPrediction = parseJSON(careerRaw) || fallbackCareerPrediction(analysis);
  const portfolio = parseJSON(portfolioRaw) || fallbackPortfolio(analysis);
  const strengthsWeaknesses = parseJSON(swRaw) || fallbackStrengthsWeaknesses(analysis);

  const aiPowered = !!(careerRaw || portfolioRaw || swRaw);

  return {
    careerPrediction,
    portfolio,
    strengths: strengthsWeaknesses.strengths,
    weaknesses: strengthsWeaknesses.weaknesses,
    aiPowered,
  };
}
