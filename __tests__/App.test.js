import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import App from '../App';

describe('Todo App - Unit Tests', () => {
  // Test 1: Verify that the input and add button render properly
  test('renders input and add button', () => {
    const { getByTestId, getByPlaceholderText } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    
    expect(input).toBeTruthy();
    expect(addButton).toBeTruthy();
    expect(getByPlaceholderText('Enter a task')).toBeTruthy();
  });

  // Test 2: Check if a task is added when pressing "Add"
  test('adds a task when Add button is pressed', async () => {
    const { getByTestId, getByText } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    
    // Type a task
    fireEvent.changeText(input, 'Buy Milk');
    
    // Press Add button
    fireEvent.press(addButton);
    
    // Check if task appears in the list
    await waitFor(() => {
      expect(getByText('Buy Milk')).toBeTruthy();
    });
  });

  // Test 3: Check if a task is removed when pressing "Delete"
  test('removes a task when Delete button is pressed', async () => {
    const { getByTestId, getByText, queryByText } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    
    // Add a task
    fireEvent.changeText(input, 'Buy Milk');
    fireEvent.press(addButton);
    
    // Wait for task to appear
    await waitFor(() => {
      expect(getByText('Buy Milk')).toBeTruthy();
    });
    
    // Get the task list to find the task ID
    const taskList = getByTestId('task-list');
    const tasks = taskList.props.data;
    const taskToDelete = tasks.find((item) => item.text === 'Buy Milk');
    
    expect(taskToDelete).toBeTruthy();
    
    // Get delete button using the task ID
    const deleteButton = getByTestId(`delete-button-${taskToDelete.id}`);
    fireEvent.press(deleteButton);
    
    // Wait for task to be removed
    await waitFor(() => {
      expect(queryByText('Buy Milk')).toBeNull();
    });
  });

  // Additional test: Verify input is cleared after adding task
  test('clears input after adding a task', async () => {
    const { getByTestId } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    
    fireEvent.changeText(input, 'Test Task');
    expect(input.props.value).toBe('Test Task');
    
    fireEvent.press(addButton);
    
    await waitFor(() => {
      expect(input.props.value).toBe('');
    });
  });
});

