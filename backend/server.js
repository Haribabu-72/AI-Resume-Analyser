import dotenv from 'dotenv';
dotenv.config();
import express from 'express'
import cors from 'cors';
import { PDFParse } from 'pdf-parse';
import { GoogleGenAI } from '@google/genai';


const app = express();


app.use(cors());

app.use(express.json({ limit: "10mb" }))

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
})

console.log(process.env.GEMINI_API_KEY);

app.post("/get-ats", async (req, res) => {
    try {

        // const result = {
        //     ats: "60%",
        //     missingKeywords: ["python"],
        //     matchingWords: ["react", "express"],
        //     suggestions: "Add more details about project"
        // }

        if (!req.body.resumeInBase64 || !req.body.jd) {
            return res.status(400).json({
                message: "Resume or Job Description missing."
            });
        }

        // Convert base64 data into buffer that means pdf data into binary format
        const base64 = req.body.resumeInBase64.split(",")[1];
        const dataInBuffer = Buffer.from(base64, 'base64')
        //buffer data into normal use pdf-parse package
        const parser = new PDFParse({ data: dataInBuffer });
        const pdfToActualText = await parser.getText();
        // console.log(pdfToActualText, "pdf to actual text");
        //call gemini ai
        const resumeText = pdfToActualText.text.replace(/\s+/g, " ").trim();
        const jobDescription = req.body.jd;

        const prompt = `
        You are an ATS (Applicant Tracking System).

        Compare the following resume with the job description.

        Resume:
        ${resumeText}

        Job Description:
        ${jobDescription}

        Return ONLY valid JSON.

        Format:

        {
        "ats": "0-100%",
        "matchingWords": [],
        "missingKeywords": [],
        "suggestions": []
        }

        Rules:
        - ats should be a percentage like "82%"
        - matchingWords should contain skills present in both resume and JD.
        - missingKeywords should contain important skills present in JD but absent in resume.
        - suggestions should contain 3-5 concise suggestions.
        Do not include markdown.
        Do not explain anything.
        Return JSON only.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });

        console.log(response.text, "response from gemini ai api");
        //remove spaces or anything not needed
        let output = response.text.trim();

        output = output
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const aiResponse = JSON.parse(output);

        console.log(aiResponse, "full response from ai in text");

        res.status(200).json({ message: "ok", data: aiResponse })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: err.message
        });
    }
})


app.listen(4000, () => { console.log('server running on port 4000') })