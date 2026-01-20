import { User } from '@/types/userTypes';

// Mock Users with all related data nested
export const users: User[] = [
  {
    id: '0001',
    firstName: 'Sarah',
    lastName: 'Johnson',
    username: 'sample',
    password: 'sample',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    transactionCode: '6363',
    transactionMsg: "The recipient's bank account could not be verified. Please double-check the account number and routing number, then try again.",
    createdAt: '2023-01-15',
    accounts: [
      {
        type: 'checking',
        name: 'Everyday Checking',
        accountNumber: '1234567890',
        balance: 8547.32,
        isPrimary: true,
        transactions: [
          {
            merchant: 'Starbucks',
            category: 'Food & Drink',
            date: 'Dec 12, 2024',
            amount: 1500.0,
            status: 'success'
          },
          {
            merchant: 'Payroll Deposit',
            category: 'Income',
            date: 'Dec 5, 2024',
            amount: 3250.0,
            status: 'success'
          },
          {
            merchant: 'Chipotle',
            category: 'Food & Drink',
            date: 'Dec 4, 2024',
            amount: -14.32,
            status: 'success'
          },
          {
            merchant: 'Shell Gas Station',
            category: 'Transportation',
            date: 'Dec 3, 2024',
            amount: -52.18,
            status: 'success'
          },
          {
            merchant: 'Electric Company',
            category: 'Utilities',
            date: 'Dec 2, 2024',
            amount: -124.5,
            status: 'failed'
          },
          {
            merchant: 'Rent Payment',
            category: 'Housing',
            date: 'Dec 1, 2024',
            amount: -1850.0,
            status: 'success'
          },
          {
            merchant: 'Netflix',
            category: 'Entertainment',
            date: 'Nov 30, 2024',
            amount: -15.99,
            status: 'success'
          },
          {
            merchant: 'Uber',
            category: 'Transportation',
            date: 'Nov 28, 2024',
            amount: -23.45,
            status: 'success'
          },
          {
            merchant: 'Interest Payment',
            category: 'Income',
            date: 'Nov 30, 2024',
            amount: 24.5,
            status: 'success'
          },
          {
            merchant: 'Amazon',
            category: 'Shopping',
            date: 'Dec 4, 2024',
            amount: -89.99,
            status: 'processing'
          }
        ]
      },
      {
        type: 'savings',
        name: 'High Yield Savings',
        accountNumber: '0987654321',
        balance: 24892.5,
        isPrimary: false,
        transactions: [
          {
            merchant: 'Salary Bonus',
            category: 'Income',
            date: 'Dec 10, 2024',
            amount: 500.0,
            status: 'success'
          },
          {
            merchant: 'Monthly Savings Transfer',
            category: 'Transfer',
            date: 'Dec 1, 2024',
            amount: 1000.0,
            status: 'success'
          }
        ]
      }
    ],
    cards: [
      {
        id: 'card_001',
        cardNumber: '4111111111111111',
        cardHolder: 'SARAH JOHNSON',
        expiryDate: '12/26',
        cvv: '123',
        cardType: 'debit',
        cardName: 'Everyday Checking Card',
        balance: 8547.32,
        issuer: 'Visa',
        isPrimary: true,
        createdAt: '2022-06-15'
      }
    ]
  },
  {
    id: '0002',
    firstName: 'Mary',
    lastName: 'Brackel',
    email: 'm**@gmail.com',
    username: 'Mary_Brackel66',
    password: 'Brackel66@36',
    transactionCode: '7894',
    createdAt: '2026-1-20', // y-m-d
    transactionMsg: 'Your account is on hold. You cannot make transactions right now. Please contact our customer service team for assistance.',
    accounts: [
      {
        type: 'checking',
        name: 'Everyday Checking',
        accountNumber: '9876543210',
        balance: 2450000.0,
        isPrimary: true,
        transactions: [
          {
            merchant: 'Investment Account',
            category: '****4721',
            date: 'Dec 1, 2025',
            amount: 450000,
            status: 'success'
          },
          {
            merchant: 'Loan Repayment',
            category: '****3859',
            date: 'Nov 16, 2025',
            amount: -50000,
            status: 'success'
          },
          {
            merchant: 'Fort Lauderdale (FLL)',
            category: '****9184',
            date: 'Oct 25, 2025',
            amount: -558000,
            status: 'success'
          },
          {
            merchant: 'Accrued Investment Credit',
            category: '****7605',
            date: 'Oct 12, 2025',
            amount: 555000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Mark Gilleson',
            category: '****6317',
            date: 'Oct 9, 2025',
            amount: -600000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Karen Williams',
            category: '****8423',
            date: 'Sept 20, 2025',
            amount: 554000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Kate Caleb',
            category: '****5198',
            date: 'Sept 5, 2025',
            amount: 557000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Benson John',
            category: '****2746',
            date: 'Aug 28, 2025',
            amount: -555000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Michael Adams',
            category: '****9302',
            date: 'Aug 14, 2025',
            amount: 600000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Sarah Williams',
            category: '****1857',
            date: 'July 19, 2025',
            amount: -553000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Daniel Thompson',
            category: '****7640',
            date: 'July 2, 2025',
            amount: -556000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Olivia Brown',
            category: '****4923',
            date: 'June 7, 2025',
            amount: 555000,
            status: 'success'
          },
          {
            merchant: 'Transfer from James Anderson',
            category: '****6185',
            date: 'May 11, 2025',
            amount: 554000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Emily Johnson',
            category: '****3072',
            date: 'April 21, 2025',
            amount: -556000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Robert Miller',
            category: '****8391',
            date: 'Mar 27, 2025',
            amount: 555000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Linda Garcia',
            category: '****1406',
            date: 'Mar 13, 2025',
            amount: -556000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Christopher Wilson',
            category: '****9217',
            date: 'Feb 18, 2025',
            amount: -600000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Patricia Martinez',
            category: '****5648',
            date: 'Feb 6, 2025',
            amount: -556000,
            status: 'success'
          },
          {
            merchant: 'Transfer from David Taylor',
            category: '****7830',
            date: 'Jan 24, 2025',
            amount: 553000,
            status: 'success'
          },
          {
            merchant: 'Transfer to Anthony Moore',
            category: '****4095',
            date: 'Jan 15, 2025',
            amount: -600000,
            status: 'success'
          },
          {
            merchant: 'Transfer from Corporate Shared Assets',
            category: '****4464',
            date: 'Jan 8, 2025',
            amount: 11350000,
            status: 'success'
          }
        ]
      },
      {
        type: 'savings',
        name: 'High Yield Savings',
        accountNumber: '0987654321',
        balance: 0.0,
        isPrimary: false
      }
    ],
    cards: [
      {
        id: 'card_003',
        cardNumber: '4532987654321098',
        expiryDate: '08/27',
        cvv: '789',
        cardType: 'debit',
        cardName: 'Premier Checking Card',
        issuer: 'Visa',
        isPrimary: true,
        createdAt: '2021-09-10'
      }
    ]
  }
];
