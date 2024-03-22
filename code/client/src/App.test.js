import {render, screen} from '@testing-library/react';
import App, {AppRoutes} from './components/App';
import {createMemoryHistory} from 'history'
import React from 'react'
import {Dashboard} from "./components/Dashboard/Dashboard";
import {Guest} from "./components/Guest/Guest";
import {Booking} from "./components/Booking/Booking";
import {Room} from "./components/Room/Room";
import {Calendar} from "./components/Calendar/Calendar";
import { MemoryRouter } from 'react-router-dom';
describe('App', () => {
    test('renders App component', () => {
        render(<App />);
        screen.getByText('Hotel Management System');
    });
});

describe('Dashboard', () => {
    test('renders Dashboard component', () => {
        const history = createMemoryHistory()
        history.push('/')
        render(<App />);
        screen.getByTestId('dashboard-title');
    });
});

describe('Guest', () => {
    test('renders Guest component', () => {
        render(
            <MemoryRouter initialEntries={['/guest']}>
                <AppRoutes />
            </MemoryRouter>
        );
        screen.getByText('Guest Search');
    });
});

describe('Calendar', () => {
    test('renders Calendar component', () => {
        render(
            <MemoryRouter initialEntries={['/calendar']}>
                <AppRoutes />
            </MemoryRouter>
        );
        screen.getByText('Room Calendar');
    });
});

describe('Booking', () => {
    test('renders Booking component', () => {
        render(
            <MemoryRouter initialEntries={['/booking']}>
                <AppRoutes />
            </MemoryRouter>
        );
        screen.getByText('Booking Search');
    });
});

describe('Room', () => {
    test('renders Room component', () => {
        render(
            <MemoryRouter initialEntries={['/room']}>
                <AppRoutes />
            </MemoryRouter>
        );
        screen.getByText('Rooms');
    });
});




