
// import React from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from './ui/card.tsx';
// import { Borrower, PipelineData } from '../types';

// interface BorrowerPipelineProps {
//   data: PipelineData | null;
//   onBorrowerSelect: (borrower: Borrower) => void;
// }

// export const BorrowerPipeline: React.FC<BorrowerPipelineProps> = ({
//   data,
//   onBorrowerSelect
// }) => {
//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle>Borrower Pipeline</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b">
//                 <th className="text-left py-2">New</th>
//                 <th className="text-left py-2">In Review</th>
//                 <th className="text-left py-2">Approved</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td className="py-3">
//                   {data?.new.map(borrower => (
//                     <BorrowerRow
//                       key={borrower.id}
//                       borrower={borrower}
//                       onSelect={onBorrowerSelect}
//                     />
//                   ))}
//                 </td>
//                 <td className="py-3">
//                   {data?.in_review.map(borrower => (
//                     <BorrowerRow
//                       key={borrower.id}
//                       borrower={borrower}
//                       onSelect={onBorrowerSelect}
//                     />
//                   ))}
//                 </td>
//                 <td className="py-3">
//                   {data?.approved.map(borrower => (
//                     <BorrowerRow
//                       key={borrower.id}
//                       borrower={borrower}
//                       onSelect={onBorrowerSelect}
//                     />
//                   ))}
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
        
//         <div className="mt-6">
//           <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-2">
//             F-SANATISED ACTIVE
//           </h3>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// const BorrowerRow: React.FC<{
//   borrower: Borrower;
//   onSelect: (borrower: Borrower) => void;
// }> = ({ borrower, onSelect }) => {
//   return (
//     <div
//       className="p-2 border-b last:border-b-0 hover:bg-accent cursor-pointer transition-colors"
//       onClick={() => onSelect(borrower)}
//     >
//       <div className="flex justify-between items-start">
//         <div>
//           <h4 className="font-medium">{borrower.name}</h4>
//           <p className="text-sm text-muted-foreground">{borrower.loan_type}</p>
//         </div>
//         <div className="text-right">
//           <p className="font-semibold">${borrower.amount?.toLocaleString()}</p>
//           <span className={`inline-block px-2 py-1 text-xs rounded-full ${
//             borrower.status === 'New' ? 'bg-blue-100 text-blue-800' :
//             borrower.status === 'In Review' ? 'bg-yellow-100 text-yellow-800' :
//             'bg-green-100 text-green-800'
//           }`}>
//             {borrower.status}
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };


// components/BorrowerPipeline.tsx
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs.tsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.tsx';
import { RadioGroup, RadioGroupItem } from './ui/radio-group.tsx';
import { Label } from './ui/label.tsx';
import { Borrower, PipelineData } from '../types';

interface BorrowerPipelineProps {
  data: PipelineData | null;
  onBorrowerSelect: (borrower: Borrower) => void;
}

export const BorrowerPipeline: React.FC<BorrowerPipelineProps> = ({
  data,
  onBorrowerSelect
}) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Borrower Pipeline</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="new" className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="new">New</TabsTrigger>
            <TabsTrigger value="in_review">In Review</TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
          </TabsList>
          
          <TabsContent value="new" className="space-y-3">
            {data?.new.map(borrower => (
              <BorrowerCard 
                key={borrower.id} 
                borrower={borrower} 
                onSelect={onBorrowerSelect}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="in_review" className="space-y-3">
            {data?.in_review.map(borrower => (
              <BorrowerCard 
                key={borrower.id} 
                borrower={borrower} 
                onSelect={onBorrowerSelect}
              />
            ))}
          </TabsContent>
          
          <TabsContent value="approved" className="space-y-3">
            {data?.approved.map(borrower => (
              <BorrowerCard 
                key={borrower.id} 
                borrower={borrower} 
                onSelect={onBorrowerSelect}
              />
            ))}
          </TabsContent>
        </Tabs>
        
        {/* Radio Section */}
        <div className="mt-6 pt-4 border-t">
          <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground mb-3">
            F-SANATISED ACTIVE
          </h3>
          <RadioGroup defaultValue="option-one" className="space-y-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-one" id="option-one" />
              <Label htmlFor="option-one" className="text-sm">Option One</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-two" id="option-two" />
              <Label htmlFor="option-two" className="text-sm">Option Two</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
};

const BorrowerCard: React.FC<{ 
  borrower: Borrower; 
  onSelect: (borrower: Borrower) => void;
}> = ({ borrower, onSelect }) => {
  return (
    <div 
      className="flex justify-between items-start p-3 border rounded-lg hover:bg-accent cursor-pointer transition-colors"
      onClick={() => onSelect(borrower)}
    >
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-semibold text-sm">{borrower.name}</h4>
          <span className={`inline-block px-2 py-1 text-xs rounded-full ${
            borrower.status === 'New' ? 'bg-blue-100 text-blue-800' :
            borrower.status === 'In Review' ? 'bg-yellow-100 text-yellow-800' :
            borrower.status === 'Renew' ? 'bg-purple-100 text-purple-800' :
            'bg-green-100 text-green-800'
          }`}>
            {borrower.status}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-1">{borrower.loan_type}</p>
        <p className="text-sm font-semibold">${borrower.amount?.toLocaleString()}</p>
      </div>
    </div>
  );
};