import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import App from '../App';

describe('Todo App - Integration Tests', () => {
  test('adds multiple tasks, deletes one, and ensures list updates correctly', async () => {
    const { getByTestId, getByText, queryByText } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    const taskList = getByTestId('task-list');
    
    // Add first task
    fireEvent.changeText(input, 'Buy Milk');
    fireEvent.press(addButton);
    
    // Add second task
    await waitFor(() => {
      expect(getByText('Buy Milk')).toBeTruthy();
    });
    
    fireEvent.changeText(input, 'Buy Bread');
    fireEvent.press(addButton);
    
    // Add third task
    await waitFor(() => {
      expect(getByText('Buy Bread')).toBeTruthy();
    });
    
    fireEvent.changeText(input, 'Buy Eggs');
    fireEvent.press(addButton);
    
    // Wait for all tasks to be added
    await waitFor(() => {
      expect(getByText('Buy Milk')).toBeTruthy();
      expect(getByText('Buy Bread')).toBeTruthy();
      expect(getByText('Buy Eggs')).toBeTruthy();
    });
    
    // Verify correct number of tasks (3 tasks)
    const tasks = taskList.props.data;
    expect(tasks.length).toBe(3);
    
    // Delete the second task (Buy Bread)
    // Find the task with text "Buy Bread"
    const breadTask = tasks.find((task) => task.text === 'Buy Bread');
    expect(breadTask).toBeTruthy();
    
    // Get delete button for this task
    const deleteButton = getByTestId(`delete-button-${breadTask.id}`);
    fireEvent.press(deleteButton);
    
    // Wait for task to be deleted
    await waitFor(() => {
      expect(queryByText('Buy Bread')).toBeNull();
    });
    
    // Verify remaining tasks
    expect(getByText('Buy Milk')).toBeTruthy();
    expect(getByText('Buy Eggs')).toBeTruthy();
    
    // Verify correct number of tasks after deletion (2 tasks)
    const updatedTasks = taskList.props.data || [];
    expect(updatedTasks.length).toBe(2);
  });

  test('verifies correct number of tasks after each operation', async () => {
    const { getByTestId, getByText } = render(<App />);
    
    const input = getByTestId('task-input');
    const addButton = getByTestId('add-button');
    const taskList = getByTestId('task-list');
    
    // Initially, there should be 0 tasks
    expect(taskList.props.data.length).toBe(0);
    
    // Add first task
    fireEvent.changeText(input, 'Task 1');
    fireEvent.press(addButton);
    
    await waitFor(() => {
      expect(getByText('Task 1')).toBeTruthy();
      expect(taskList.props.data.length).toBe(1);
    });
    
    // Add second task
    fireEvent.changeText(input, 'Task 2');
    fireEvent.press(addButton);
    
    await waitFor(() => {
      expect(getByText('Task 2')).toBeTruthy();
      expect(taskList.props.data.length).toBe(2);
    });
    
    // Add third task
    fireEvent.changeText(input, 'Task 3');
    fireEvent.press(addButton);
    
    await waitFor(() => {
      expect(getByText('Task 3')).toBeTruthy();
      expect(taskList.props.data.length).toBe(3);
    });
    
    // Delete one task
    const task2 = taskList.props.data.find((task) => task.text === 'Task 2');
    const deleteButton = getByTestId(`delete-button-${task2.id}`);
    fireEvent.press(deleteButton);
    
    await waitFor(() => {
      expect(taskList.props.data.length).toBe(2);
    });
  });
});

