export default {
    INTEREST_EXTRACTOR: `Available interests in our platform: {{course_tags}}, Student Query: "{{user_prompt}}". 
    Select the most relevant interests from the available list only.  
    Response schema:{"relavant_interests":["Interest1","Interest2"]}
    Rules:
    - Do not explain.
    - Do not add markdown.
    - Do not use \`\`\`json.
    - Do not add text before or after JSON.`,
    RECOMMENDATIONS:`Student interests: {{interests}}. Recommendations: {{recommendations}}. Generate a short recommendation.`
}