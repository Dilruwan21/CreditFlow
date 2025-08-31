// components/BorrowerDetail.tsx
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.tsx';
import { Badge } from './ui/badge.tsx';
import { Button } from './ui/button.tsx';
import { Checkbox } from './ui/checkbox.tsx';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { Borrower } from '../types';
import { mockApi } from '../services/mockApi.ts';

interface BorrowerDetailProps {
  borrower: Borrower | null;
}

export const BorrowerDetail: React.FC<BorrowerDetailProps> = ({ borrower }) => {
  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string>('');

  if (!borrower) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Select a borrower to view details</p>
        </CardContent>
      </Card>
    );
  }

  const handleAction = async (action: string, apiCall: () => Promise<any>) => {
    setIsLoading(action);
    setActionMessage('');
    
    try {
      const result = await apiCall();
      setActionMessage(result.message);
      
      // Show success message for 3 seconds
      setTimeout(() => {
        setActionMessage('');
      }, 3000);
      
    } catch (error) {
      setActionMessage('Action failed. Please try again.');
    } finally {
      setIsLoading(null);
    }
  };

  const handleRequestDocuments = () => {
    handleAction('documents', () => mockApi.requestDocuments(borrower.id));
  };

  const handleSendToValuer = () => {
    handleAction('valuer', () => mockApi.sendToValuer(borrower.id));
  };

  const handleApprove = () => {
    handleAction('approve', () => mockApi.approveLoan(borrower.id));
  };

  const handleEscalate = () => {
    handleAction('escalate', () => mockApi.escalateToCommittee(borrower.id));
  };

  return (
    <div className="space-y-6">
      {/* Action Message */}
      {actionMessage && (
        <div className={`p-3 rounded-lg ${
          actionMessage.includes('failed') 
            ? 'bg-red-100 text-red-800 border border-red-200' 
            : 'bg-green-100 text-green-800 border border-green-200'
        }`}>
          {actionMessage}
        </div>
      )}

      {/* Borrower Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold">{borrower.name}</h2>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={borrower.status === 'In Review' ? 'secondary' : 'default'}>
                  {borrower.status}
                </Badge>
              </div>
              <p className="text-muted-foreground mt-1">{borrower.email}</p>
              <p className="text-muted-foreground">{borrower.phone}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Explainability Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AI Explainability</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox id="income-inconsistent" />
            <label htmlFor="income-inconsistent" className="text-sm">
              Income inconsistent with Bank statements
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="debt-ratio" defaultChecked />
            <label htmlFor="debt-ratio" className="text-sm">
              High Debt-to-Income Ratio detected
            </label>
          </div>
          <div className="flex gap-2 pt-4">
            <Button 
              variant="outline" 
              onClick={handleRequestDocuments}
              disabled={isLoading !== null}
            >
              {isLoading === 'documents' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Request Documents
            </Button>
            <Button 
              variant="outline" 
              onClick={handleSendToValuer}
              disabled={isLoading !== null}
            >
              {isLoading === 'valuer' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Send to Valuer
            </Button>
            <Button 
              onClick={handleApprove}
              disabled={isLoading !== null}
            >
              {isLoading === 'approve' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Approve
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Loan Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Loan Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Employment</p>
              <p className="font-medium">{borrower.employment}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Income</p>
              <p className="font-medium">${borrower.income.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Existing Loan</p>
              <p className="font-medium">${borrower.existing_loan.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Credit Score</p>
              <p className="font-medium">{borrower.credit_score}</p>
            </div>
          </div>
          
          {/* Escalate Button */}
          <div className="mt-6">
            <Button 
              className="w-full" 
              variant="destructive"
              onClick={handleEscalate}
              disabled={isLoading !== null}
            >
              {isLoading === 'escalate' ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Escalate to Credit Committee
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};