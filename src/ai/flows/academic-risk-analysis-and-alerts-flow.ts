'use server';
/**
 * @fileOverview An AI agent for analyzing student academic and attendance data to identify at-risk students.
 *
 * - academicRiskAnalysisAndAlerts - A function that analyzes student data for risk and suggests interventions.
 * - AcademicRiskAnalysisInput - The input type for the academicRiskAnalysisAndAlerts function.
 * - AcademicRiskAnalysisOutput - The return type for the academicRiskAnalysisAndAlerts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentAttendanceRecordSchema = z.object({
  date: z.string().describe('Date of attendance (YYYY-MM-DD).'),
  status: z.enum(['Present', 'Absent', 'Late']).describe('Attendance status.'),
  subject: z.string().describe('Subject or class for this attendance.'),
});

const StudentGradeRecordSchema = z.object({
  subject: z.string().describe('Subject name.'),
  grade: z.number().min(0).max(100).describe('Grade received (0-100).'),
  assignment: z.string().optional().describe('Name or type of assignment/test.'),
});

const StudentDataSchema = z.object({
  id: z.string().describe('Unique student identifier.'),
  name: z.string().describe('Full name of the student.'),
  attendance: z.array(StudentAttendanceRecordSchema).describe('List of attendance records for the student.'),
  grades: z.array(StudentGradeRecordSchema).describe('List of grade records for the student.'),
});

export const AcademicRiskAnalysisInputSchema = z.object({
  studentsData: z.array(StudentDataSchema).describe('An array of student data including attendance and grades for analysis.'),
});
export type AcademicRiskAnalysisInput = z.infer<typeof AcademicRiskAnalysisInputSchema>;

const RiskAssessmentItemSchema = z.object({
  studentId: z.string().describe('Unique student identifier.'),
  studentName: z.string().describe('Full name of the student.'),
  riskLevel: z.enum(['Low', 'Medium', 'High']).describe('Assessed risk level for the student.'),
  riskReasons: z.string().describe('Detailed explanation of why the student is at risk, including specific patterns in attendance and grades.'),
  suggestedInterventions: z.array(z.string()).describe('List of actionable suggestions for intervention, such as parent meetings, tutoring, or counseling.'),
});

export const AcademicRiskAnalysisOutputSchema = z.object({
  atRiskStudents: z.array(RiskAssessmentItemSchema).describe('A list of students identified as being at academic or attendance risk.'),
  summary: z.string().optional().describe('An overall summary of the risk assessment for the entire group of students.'),
});
export type AcademicRiskAnalysisOutput = z.infer<typeof AcademicRiskAnalysisOutputSchema>;

export async function academicRiskAnalysisAndAlerts(input: AcademicRiskAnalysisInput): Promise<AcademicRiskAnalysisOutput> {
  return academicRiskAnalysisAndAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'academicRiskAnalysisPrompt',
  input: { schema: AcademicRiskAnalysisInputSchema },
  output: { schema: AcademicRiskAnalysisOutputSchema },
  prompt: `You are an AI-powered educational data analyst. Your task is to analyze student attendance and academic performance data to identify students who are at risk of academic failure or significant attendance issues. For each student, you must:
1. Determine their risk level (Low, Medium, or High).
2. Clearly explain the reasons for their risk, citing specific patterns in their attendance and grades.
3. Suggest concrete, actionable interventions.

Here is the data for the students:

{{#each studentsData}}
Student ID: {{{id}}}
Student Name: {{{name}}}

Attendance Records:
{{#if attendance}}
  {{#each attendance}}
    Date: {{{date}}}, Status: {{{status}}}, Subject: {{{subject}}}
  {{/each}}
{{else}}
  No attendance records.
{{/if}}

Grade Records:
{{#if grades}}
  {{#each grades}}
    Subject: {{{subject}}}, Grade: {{{grade}}}{{#if assignment}}, Assignment: {{{assignment}}}{{/if}}
  {{/each}}
{{else}}
  No grade records.
{{/if}}
---
{{/each}}

Analyze the provided data and return a JSON object containing an array of 'atRiskStudents' and an optional 'summary'.
For each 'atRiskStudent', include their 'studentId', 'studentName', 'riskLevel', 'riskReasons', and 'suggestedInterventions'.`,
});

const academicRiskAnalysisAndAlertsFlow = ai.defineFlow(
  {
    name: 'academicRiskAnalysisAndAlertsFlow',
    inputSchema: AcademicRiskAnalysisInputSchema,
    outputSchema: AcademicRiskAnalysisOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  },
);
