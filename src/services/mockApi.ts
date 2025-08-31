// // services/mockApi.ts
// import { Borrower, PipelineData, Broker } from './../types';

// // Simulate API delay
// const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// export const mockApi = {
//   getBorrowerPipeline: async (): Promise<PipelineData> => {
//     await delay(500);
    
//     return {
//       new: [
//         {
//           id: "1",
//           name: "Sarah Dunn",
//           loan_type: "Home Loan",
//           amount: 300000,
//           status: "Renew",
//           email: "sarah.dunn@example.com",
//           phone: "(355)123-4557",
//           loan_amount: 300000,
//           employment: "At Tech Company",
//           income: 120000,
//           existing_loan: 240000,
//           credit_score: 720,
//           source_of_funds: "Declared",
//           risk_signal: "Missing Source of Funds declaration",
//           ai_flags: [
//             "Income Inconsistent with Bank statements",
//             "High Debt-to-Income Ratio detected"
//           ]
//         },
//         {
//           id: "3",
//           name: "Lisa Carter",
//           loan_type: "Home Loan",
//           amount: 450000,
//           status: "New",
//           email: "lisa.carter@example.com",
//           phone: "(355)123-4558",
//           loan_amount: 450000,
//           employment: "At Finance Company",
//           income: 150000,
//           existing_loan: 200000,
//           credit_score: 780,
//           source_of_funds: "Declared",
//           risk_signal: "",
//           ai_flags: []
//         }
//       ],
//       in_review: [
//         {
//           id: "2",
//           name: "Alan Matthews",
//           loan_type: "Personal Loan",
//           amount: 20000,
//           status: "In Review",
//           email: "alan.matthews@example.com",
//           phone: "(355)123-4559",
//           loan_amount: 20000,
//           employment: "At Marketing Agency",
//           income: 80000,
//           existing_loan: 10000,
//           credit_score: 680,
//           source_of_funds: "Declared",
//           risk_signal: "High debt-to-income ratio",
//           ai_flags: ["High Debt-to-Income Ratio detected"]
//         }
//       ],
//       approved: []
//     };
//   },

//   getBorrowerDetail: async (id: string): Promise<Borrower> => {
//     await delay(300);
    
//     const borrowers = {
//       "1": {
//         id: "1",
//         name: "Sarah Dunn",
//         email: "sarah.dunn@example.com",
//         phone: "(355)123-4557",
//         loan_amount: 300000,
//         status: "In Review",
//         employment: "At Tech Company",
//         income: 120000,
//         existing_loan: 240000,
//         credit_score: 720,
//         source_of_funds: "Declared",
//         risk_signal: "Missing Source of Funds declaration",
//         ai_flags: [
//           "Income Inconsistent with Bank statements",
//           "High Debt-to-Income Ratio detected"
//         ]
//       },
//       "2": {
//         id: "2",
//         name: "Alan Matthews",
//         email: "alan.matthews@example.com",
//         phone: "(355)123-4559",
//         loan_amount: 20000,
//         status: "In Review",
//         employment: "At Marketing Agency",
//         income: 80000,
//         existing_loan: 10000,
//         credit_score: 680,
//         source_of_funds: "Declared",
//         risk_signal: "High debt-to-income ratio",
//         ai_flags: ["High Debt-to-Income Ratio detected"]
//       },
//       "3": {
//         id: "3",
//         name: "Lisa Carter",
//         email: "lisa.carter@example.com",
//         phone: "(355)123-4558",
//         loan_amount: 450000,
//         status: "New",
//         employment: "At Finance Company",
//         income: 150000,
//         existing_loan: 200000,
//         credit_score: 780,
//         source_of_funds: "Declared",
//         risk_signal: "",
//         ai_flags: []
//       }
//     };
    
//     return borrowers[id as keyof typeof borrowers];
//   },
  
//   getBrokerInfo: async (): Promise<Broker> => {
//     await delay(300);
    
//     return {
//       name: "Robert Turner",
//       deals: 16,
//       approval_rate: "75%",
//       pending: 7660
//     };
//   },
  
//   getOnboardingWorkflow: async (): Promise<{ steps: string[] }> => {
//     await delay(300);
    
//     return {
//       steps: [
//         "Deal Intake",
//         "IDV & Credit Check",
//         "Document Upload",
//         "AI Validation",
//         "Credit Committee",
//         "Approval & Docs",
//         "Funder Syndication"
//       ]
//     };
//   },
  
//   requestDocuments: async (id: string): Promise<{ success: boolean; message: string }> => {
//     await delay(300);
//     return { success: true, message: "Documents requested." };
//   },
  
//   sendToValuer: async (id: string): Promise<{ success: boolean; message: string }> => {
//     await delay(300);
//     return { success: true, message: "Valuer notified." };
//   },
  
//   approveLoan: async (id: string): Promise<{ success: boolean; message: string }> => {
//     await delay(300);
//     return { success: true, message: "Loan approved." };
//   },
  
//   escalateToCommittee: async (id: string): Promise<{ success: boolean; message: string }> => {
//     await delay(300);
//     return { success: true, message: "Escalated to Credit Committee." };
//   }
// };



// services/mockApi.ts
import { Borrower, PipelineData, Broker } from '../types';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  getBorrowerPipeline: async (): Promise<PipelineData> => {
    await delay(500);
    
    return {
      new: [
        {
          id: "1",
          name: "Sarah Dunn",
          loan_type: "Home Loan",
          amount: 300000,
          status: "Renew",
          email: "sarah.dunn@example.com",
          phone: "(355)123-4557",
          loan_amount: 300000,
          employment: "At Tech Company",
          income: 120000,
          existing_loan: 240000,
          credit_score: 720,
          source_of_funds: "Declared",
          risk_signal: "Missing Source of Funds declaration",
          ai_flags: [
            "Income Inconsistent with Bank statements",
            "High Debt-to-Income Ratio detected"
          ]
        },
        {
          id: "3",
          name: "Lisa Carter",
          loan_type: "Home Loan",
          amount: 450000,
          status: "New",
          email: "lisa.carter@example.com",
          phone: "(355)123-4558",
          loan_amount: 450000,
          employment: "At Finance Company",
          income: 150000,
          existing_loan: 200000,
          credit_score: 780,
          source_of_funds: "Declared",
          risk_signal: "",
          ai_flags: []
        }
      ],
      in_review: [
        {
          id: "2",
          name: "Alan Matthews",
          loan_type: "Personal Loan",
          amount: 20000,
          status: "In Review",
          email: "alan.matthews@example.com",
          phone: "(355)123-4559",
          loan_amount: 20000,
          employment: "At Marketing Agency",
          income: 80000,
          existing_loan: 10000,
          credit_score: 680,
          source_of_funds: "Declared",
          risk_signal: "High debt-to-income ratio",
          ai_flags: ["High Debt-to-Income Ratio detected"]
        }
      ],
      approved: []
    };
  },

  getBorrowerDetail: async (id: string): Promise<Borrower> => {
    await delay(300);
    
    const borrowers = {
      "1": {
        id: "1",
        name: "Sarah Dunn",
        email: "sarah.dunn@example.com",
        phone: "(355)123-4557",
        loan_amount: 300000,
        status: "Renew",
        employment: "At Tech Company",
        income: 120000,
        existing_loan: 240000,
        credit_score: 720,
        source_of_funds: "Declared",
        risk_signal: "Missing Source of Funds declaration",
        ai_flags: [
          "Income Inconsistent with Bank statements",
          "High Debt-to-Income Ratio detected"
        ],
        loan_type: "Home Loan",
        amount: 300000
      },
      "2": {
        id: "2",
        name: "Alan Matthews",
        email: "alan.matthews@example.com",
        phone: "(355)123-4559",
        loan_amount: 20000,
        status: "In Review",
        employment: "At Marketing Agency",
        income: 80000,
        existing_loan: 10000,
        credit_score: 680,
        source_of_funds: "Declared",
        risk_signal: "High debt-to-income ratio",
        ai_flags: ["High Debt-to-Income Ratio detected"],
        loan_type: "Personal Loan",
        amount: 20000
      },
      "3": {
        id: "3",
        name: "Lisa Carter",
        email: "lisa.carter@example.com",
        phone: "(355)123-4558",
        loan_amount: 450000,
        status: "New",
        employment: "At Finance Company",
        income: 150000,
        existing_loan: 200000,
        credit_score: 780,
        source_of_funds: "Declared",
        risk_signal: "",
        ai_flags: [],
        loan_type: "Home Loan",
        amount: 450000
      }
    };
    
    return borrowers[id as keyof typeof borrowers];
  },
  
  getBrokerInfo: async (): Promise<Broker> => {
    await delay(300);
    
    return {
      name: "Robert Turner",
      deals: 16,
      approval_rate: "75%",
      pending: 7660
    };
  },
  
  getOnboardingWorkflow: async (): Promise<{ steps: string[] }> => {
    await delay(300);
    
    return {
      steps: [
        "Deal Intake",
        "IDV & Credit Check",
        "Document Upload",
        "AI Validation",
        "Credit Committee",
        "Approval & Docs",
        "Funder Syndication"
      ]
    };
  },
  
  requestDocuments: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(300);
    console.log(`Requesting documents for borrower ${id}`);
    return { success: true, message: "Documents requested." };
  },
  
  sendToValuer: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(300);
    console.log(`Sending to valuer for borrower ${id}`);
    return { success: true, message: "Valuer notified." };
  },
  
  approveLoan: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(300);
    console.log(`Approving loan for borrower ${id}`);
    return { success: true, message: "Loan approved." };
  },
  
  escalateToCommittee: async (id: string): Promise<{ success: boolean; message: string }> => {
    await delay(300);
    console.log(`Escalating to committee for borrower ${id}`);
    return { success: true, message: "Escalated to Credit Committee." };
  }
};