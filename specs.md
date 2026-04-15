# Parking Slot Manager (PSM)

## Purpose

Build a simple React application to manage parking slots and vehicle allocations.

## Tech Stack

  React 18
  TypeScript
  react-router-dom v6
  CSS (or CSS Modules)
  Functional components only

## Basic Flow

  Parking lot contains multiple slots
  Vehicles can be parked in available slots
  Vehicle leaves → slot becomes available again
  Parking ticket is generated when a vehicle is parked
  Ticket includes vehicle details, slot number, and entry time
  On vehicle exit:
    Ticket is closed
    Exit time is recorded
    Slot is freed

# Core Entities

## Slot

  id: string
  number: string
  isAvailable: boolean

## Vehicle

  id: string
  licensePlate: string
  ownerName: string

## Ticket

  id: string
  vehicleId: string
  slotId: string
  entryTime: string
  exitTime?: string
  isActive: boolean

## Business Rules

  A slot can only hold one vehicle at a time
  Vehicle cannot be parked if no slots are available
  Ticket must be closed when vehicle exits
  Slot availability updates only after successful vehicle exit

## Screens

  Slot List (shows available and occupied slots)
  Park Vehicle (assigns vehicle to slot and generates ticket)
  Ticket List (shows active and closed tickets)

## Routing

  `/slots` → Slot List
  `/tickets/new` → Park Vehicle (create ticket)
  `/tickets` → Ticket List

## Folder Structure

src/

  components/
    SlotList/
    TicketForm/
    TicketList/
  pages/
    SlotsPage.tsx
    ParkVehiclePage.tsx
    TicketsPage.tsx
  routes/
    AppRoutes.tsx
  services/
    slotService.ts
    ticketService.ts
  types/
    slot.ts
    vehicle.ts
    ticket.ts
  utils/
    timeUtils.ts
  App.tsx
  index.tsx

## State Management

  Use React hooks
  Keep state close to where it is used
  No global state library

## Error Handling

  Show error message if no slots are available
  Handle empty slot list gracefully
  Handle invalid vehicle details gracefully

## Coding Rules

  No class components
  No `any` type
  No console.log
  Small, readable components

## Acceptance Criteria

  Slot availability displays correctly
  Vehicle can be parked only if slot is available
  Ticket is generated with correct details
  Ticket closes correctly on vehicle exit
  Slot becomes available after exit
  App runs without TypeScript errors
