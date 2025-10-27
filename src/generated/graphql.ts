/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Mutation = {
  __typename?: 'Mutation';
  addTodo: Todo;
  deleteTodo: Todo;
  markTodoCompleted: Todo;
};


export type MutationAddTodoArgs = {
  title: Scalars['String']['input'];
};


export type MutationDeleteTodoArgs = {
  id: Scalars['ID']['input'];
};


export type MutationMarkTodoCompletedArgs = {
  id: Scalars['ID']['input'];
};

export type Query = {
  __typename?: 'Query';
  todo: Todo;
  todos: Array<Todo>;
};


export type QueryTodoArgs = {
  id: Scalars['ID']['input'];
};

export type Todo = {
  __typename?: 'Todo';
  id: Scalars['ID']['output'];
  isCompleted: Scalars['Boolean']['output'];
  title: Scalars['String']['output'];
};

export type AddTodoMutationVariables = Exact<{
  title: Scalars['String']['input'];
}>;


export type AddTodoMutation = { __typename?: 'Mutation', addTodo: { __typename?: 'Todo', id: string, title: string, isCompleted: boolean } };

export type MarkTodoDoneMutationVariables = Exact<{
  title: Scalars['String']['input'];
}>;


export type MarkTodoDoneMutation = { __typename?: 'Mutation', addTodo: { __typename?: 'Todo', id: string, title: string, isCompleted: boolean } };

export type MarkTodoCompletedMutationVariables = Exact<{
  markTodoCompletedId: Scalars['ID']['input'];
}>;


export type MarkTodoCompletedMutation = { __typename?: 'Mutation', markTodoCompleted: { __typename?: 'Todo', id: string, title: string, isCompleted: boolean } };

export type DeleteTodoMutationVariables = Exact<{
  deleteTodoId: Scalars['ID']['input'];
}>;


export type DeleteTodoMutation = { __typename?: 'Mutation', deleteTodo: { __typename?: 'Todo', id: string, title: string, isCompleted: boolean } };

export type GetTodosQueryVariables = Exact<{ [key: string]: never; }>;


export type GetTodosQuery = { __typename?: 'Query', todos: Array<{ __typename?: 'Todo', id: string, title: string, isCompleted: boolean }> };


export const AddTodoDocument = gql`
    mutation AddTodo($title: String!) {
  addTodo(title: $title) {
    id
    title
    isCompleted
  }
}
    ` as unknown as DocumentNode<AddTodoMutation, AddTodoMutationVariables>;
export const MarkTodoDoneDocument = gql`
    mutation MarkTodoDone($title: String!) {
  addTodo(title: $title) {
    id
    title
    isCompleted
  }
}
    ` as unknown as DocumentNode<MarkTodoDoneMutation, MarkTodoDoneMutationVariables>;
export const MarkTodoCompletedDocument = gql`
    mutation MarkTodoCompleted($markTodoCompletedId: ID!) {
  markTodoCompleted(id: $markTodoCompletedId) {
    id
    title
    isCompleted
  }
}
    ` as unknown as DocumentNode<MarkTodoCompletedMutation, MarkTodoCompletedMutationVariables>;
export const DeleteTodoDocument = gql`
    mutation DeleteTodo($deleteTodoId: ID!) {
  deleteTodo(id: $deleteTodoId) {
    id
    title
    isCompleted
  }
}
    ` as unknown as DocumentNode<DeleteTodoMutation, DeleteTodoMutationVariables>;
export const GetTodosDocument = gql`
    query GetTodos {
  todos {
    id
    title
    isCompleted
  }
}
    ` as unknown as DocumentNode<GetTodosQuery, GetTodosQueryVariables>;