export type ListType =
  | 'issueTracker'
  | 'taskList'
  | 'contactList'
  | 'inventory'
  | 'eventItinerary';

export type FieldType =
  | 'text'
  | 'number'
  | 'date'
  | 'choice'
  | 'person'
  | 'multiLine'
  | 'boolean'
  | 'url'
  | 'currency';

export type ViewMode = 'table' | 'card';
export type SortDirection = 'asc' | 'desc';

export interface Site {
  id: string;
  name: string;
  url: string;
  color: string;
}

export interface Column {
  id: string;
  name: string;
  fieldName: string;
  type: FieldType;
  required: boolean;
  choices?: string[];
  currency?: string;
  sortable: boolean;
}

export interface ListItem {
  id: number;
  fields: Record<string, string | number | boolean | null>;
  created: string;
  modified: string;
  createdBy: string;
  modifiedBy: string;
}

export interface List {
  id: string;
  siteId: string;
  name: string;
  description: string;
  type: ListType;
  icon: string;
  color: string;
  created: string;
  lastModified: string;
  columns: Column[];
  items: ListItem[];
}

export interface Filter {
  id: string;
  columnId: string;
  fieldName: string;
  operator: 'equals' | 'contains' | 'gt' | 'lt';
  value: string;
  label: string;
}

export interface SortConfig {
  columnId: string;
  fieldName: string;
  direction: SortDirection;
}

export interface FieldRenderProps {
  column: Column;
  value: unknown;
  compact?: boolean;
}
