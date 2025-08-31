# Workspace Management System

This document describes the workspace management system implemented in the Whistle-It application using Vue 3, Vuetify, and Pinia.

## Features

### 🏢 Multiple Workspaces
- **Design Team Workspace** (DT) - Green theme
- **Development Team Workspace** (DV) - Blue theme
- Easy switching between workspaces via the left sidebar

### 📢 Channels
- Each workspace has multiple channels
- Channels display message counts
- Click to switch between channels
- Messages are stored per channel

### 👥 Members
- Workspace members with status indicators (online, away, offline)
- Member avatars with initials
- Status colors: Green (online), Orange (away), Gray (offline)

### 💬 Direct Messages
- Private conversations between members
- Start new DMs by clicking on member names
- Existing DMs are preserved

### 💾 Data Persistence
- All data is stored in browser's localStorage
- Data persists between browser sessions
- Ready for API integration

## Architecture

### Store Structure (Pinia)
```javascript
// Workspace Store
{
  workspaces: [],           // Array of all workspaces
  currentWorkspaceId: null, // Currently selected workspace
  currentChannelId: null,   // Currently selected channel
  currentDirectMessageId: null // Currently selected DM
}
```

### Workspace Data Structure
```javascript
{
  id: 'ws-1',
  name: 'Design Team',
  shortName: 'DT',
  color: '#4CAF50',
  channels: [...],          // Array of channels
  members: [...],           // Array of members
  directMessages: [...]     // Array of DMs
}
```

### Channel Data Structure
```javascript
{
  id: 'ch-1',
  name: 'general',
  messages: [...]           // Array of messages
}
```

### Message Data Structure
```javascript
{
  id: 'msg-1',
  userId: 'user-1',
  username: 'Ahmed Hassan',
  content: 'Hello everyone!',
  timestamp: '2024-01-01T10:00:00.000Z',
  avatar: 'AH'
}
```

## Usage

### Switching Workspaces
1. Click on the workspace button in the left sidebar
2. Select from the dropdown menu
3. The interface updates to show the selected workspace's data

### Using Channels
1. Select a workspace
2. Click on a channel in the center sidebar
3. View and send messages in the message area

### Starting Direct Messages
1. Select a workspace
2. Click on a member name in the Direct Messages section
3. Start a private conversation

### Sending Messages
1. Select a channel or direct message
2. Type your message in the input field
3. Press Enter or click the send button

## Components

### MainSidebar.vue
- Workspace switcher with dropdown
- Team and profile sections
- Uses workspace store for dynamic data

### ChannelList.vue
- Displays channels from current workspace
- Shows message counts
- Handles channel selection

### DirectMessages.vue
- Shows existing DMs
- Lists workspace members
- Handles DM creation and selection

### MessageBox.vue
- Main chat interface
- Integrates with workspace store
- Handles message display and input

### MessageHeader.vue
- Dynamic header based on current selection
- Shows channel/DM information
- Displays member avatars

### MessageBubble.vue
- Renders messages from current channel/DM
- Welcome messages for different contexts
- Time formatting and member colors

### MessageInput.vue
- Message input with validation
- Disabled when no channel/DM selected
- Dynamic placeholder text

## State Management

### Pinia Store
- **useWorkspaceStore**: Main workspace management
- Reactive state with computed properties
- Actions for state mutations
- Local storage persistence

### Key Actions
- `setCurrentWorkspace(workspaceId)`: Switch workspaces
- `setCurrentChannel(channelId)`: Select channel
- `setCurrentDirectMessage(dmId)`: Select DM
- `addMessageToChannel()`: Send channel message
- `addDirectMessage()`: Send DM

## Local Storage

Data is automatically saved to localStorage with the key `whistle-it-workspaces`. The store handles:
- Loading existing data on initialization
- Saving data after each mutation
- Creating default data if none exists

## API Integration Ready

The system is designed for easy API integration:

### API Service Structure
- `workspaceAPI`: Workspace CRUD operations
- `channelAPI`: Channel and message operations
- `directMessageAPI`: DM operations
- `memberAPI`: Member management
- `authAPI`: Authentication

### Integration Points
1. Replace localStorage calls with API calls
2. Add loading states and error handling
3. Implement real-time updates (WebSocket)
4. Add user authentication and permissions

## Future Enhancements

- Real-time messaging with WebSocket
- File uploads and media sharing
- User presence and typing indicators
- Message reactions and threads
- Advanced search and filtering
- Workspace templates and customization
- Mobile responsive design improvements

## Development

### Prerequisites
- Vue 3
- Vuetify 3
- Pinia
- Modern browser with localStorage support

### Setup
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Build for production: `npm run build`

### Testing
- Test workspace switching
- Verify message persistence
- Check channel/DM functionality
- Validate member status display

## Troubleshooting

### Common Issues
1. **Data not persisting**: Check localStorage permissions
2. **Workspace not switching**: Verify store initialization
3. **Messages not showing**: Check current selection state
4. **Styling issues**: Ensure Vuetify is properly configured

### Debug Mode
Enable Vue DevTools to inspect:
- Pinia store state
- Component props and data
- Vue reactivity system

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify localStorage data in DevTools
3. Review component prop passing
4. Ensure store actions are properly called
