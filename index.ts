export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department?: string;
  expertise?: string[];
  isActive: boolean;
  createdAt: string;
  lastLogin?: string;
}

export enum UserRole {
  RESEARCHER = 'RESEARCHER',
  REVIEWER = 'REVIEWER',
  ADMINISTRATOR = 'ADMINISTRATOR'
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  category: ProposalCategory;
  status: ProposalStatus;
  submittedBy: string;
  submittedAt: string;
  requestedAmount: number;
  approvedAmount?: number;
  startDate: string;
  endDate: string;
  documents: Document[];
  reviews: Review[];
  budget: BudgetItem[];
  milestones: Milestone[];
}

export enum ProposalStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  REVISION_REQUIRED = 'REVISION_REQUIRED'
}

export enum ProposalCategory {
  BASIC_RESEARCH = 'BASIC_RESEARCH',
  APPLIED_RESEARCH = 'APPLIED_RESEARCH',
  DEVELOPMENT = 'DEVELOPMENT',
  FELLOWSHIP = 'FELLOWSHIP',
  EQUIPMENT = 'EQUIPMENT'
}

export interface Review {
  id: string;
  proposalId: string;
  reviewerId: string;
  score: number;
  comments: string;
  status: ReviewStatus;
  submittedAt?: string;
  criteria: ReviewCriteria[];
}

export enum ReviewStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export interface ReviewCriteria {
  name: string;
  score: number;
  maxScore: number;
  comments?: string;
}

export interface BudgetItem {
  id: string;
  category: string;
  description: string;
  requestedAmount: number;
  approvedAmount?: number;
  spentAmount?: number;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: MilestoneStatus;
  deliverables: string[];
}

export enum MilestoneStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  OVERDUE = 'OVERDUE'
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadedAt: string;
  url: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}

export enum NotificationType {
  INFO = 'INFO',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
  ERROR = 'ERROR'
}

export interface DashboardStats {
  totalProposals: number;
  approvedProposals: number;
  pendingReviews: number;
  totalFunding: number;
  successRate: number;
  averageReviewTime: number;
}