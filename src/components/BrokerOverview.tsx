


// components/BrokerOverview.tsx
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.tsx';
import { Button } from './ui/button.tsx';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import { Broker } from '../types';
import { mockApi } from '../services/mockApi.ts';

interface BrokerOverviewProps {
  broker: Broker | null;
}

export const BrokerOverview: React.FC<BrokerOverviewProps> = ({ broker }) => {
  const [workflowSteps, setWorkflowSteps] = useState<string[]>([]);

  useEffect(() => {
    mockApi.getOnboardingWorkflow()
      .then(data => setWorkflowSteps(data.steps))
      .catch(err => console.error('Error fetching workflow:', err));
  }, []);

  if (!broker) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading broker info...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Broker Info Card */}
      <Card>
        <CardHeader>
          <CardTitle>Broker Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <h3 className="text-xl font-semibold">{broker.name}</h3>
            <p className="text-muted-foreground">Broker</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-3 bg-muted rounded-lg">
              <p className="text-2xl font-bold">{broker.deals}</p>
              <p className="text-sm text-muted-foreground">Deals</p>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <p className="text-2xl font-bold">{broker.approval_rate}</p>
              <p className="text-sm text-muted-foreground">Approval Rate</p>
            </div>
            <div className="col-span-2 text-center p-3 bg-muted rounded-lg">
              <p className="text-2xl font-bold">${broker.pending.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </div>
          </div>
          
          <div className="flex justify-between">
            <Button variant="outline" size="icon">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Mail className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <MessageSquare className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Onboarding Workflow Card */}
      <Card>
        <CardHeader>
          <CardTitle>Onboarding Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            {workflowSteps.slice(0, 2).map((step, index) => (
              <li key={index} className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold mr-3">
                  {index + 1}
                </div>
                <span className="text-sm">{step}</span>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </div>
  );
};