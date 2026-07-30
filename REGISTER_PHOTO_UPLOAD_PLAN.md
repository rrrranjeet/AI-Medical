# Register Profile Photo Upload Enhancement Plan

## Information Gathered:
- Register component uses inline template and styles in `register.component.ts`
- Current form fields: name, email, password, age, gender
- Glassmorphism design with white text on dark semi-transparent backgrounds
- Component uses Reactive Forms with FormBuilder
- Form submission handled via AuthService

## Plan:

### File to Edit: `client/src/app/components/register/register.component.ts`

#### 1. Update Component Class (TypeScript):
- Add `profileImage` property to store selected image (base64 or File)
- Add `onFileSelected()` method to handle file input change
- Add `removeImage()` method to clear selected image
- Add `onImageHover()` and `onImageLeave()` methods for hover effects
- Update form to optionally include profile image in submission

#### 2. Add Profile Photo Upload HTML (at top of form):
- Hidden file input element
- Circular avatar container (120px) with overflow hidden
- Default placeholder icon (person/user icon) when no image
- Camera icon overlay at bottom-right
- "Upload Photo" text overlay on hover
- Image preview when file is selected
- Responsive and centered layout

#### 3. Add CSS Styles:
- `.profile-upload-container` - centered wrapper
- `.profile-avatar` - circular 120px dimensions
- `.avatar-placeholder` - default icon styling
- `.avatar-image` - uploaded image styling
- `.camera-overlay` - camera icon at bottom-right
- `.upload-overlay` - hover overlay with "Upload Photo" text
- Hover effects: transform: scale(1.05), opacity transitions
- Responsive adjustments for mobile

#### 4. Preserve Existing Functionality:
- Keep all existing form fields unchanged
- Maintain all validation logic
- Keep loading states and error handling
- Maintain toast notifications
- Preserve glassmorphism design

## Implementation Order:
1. Add properties and methods to component class
2. Add HTML template for photo upload (above existing form)
3. Add CSS styles for photo upload elements
4. Test that form still works correctly

## Notes:
- Will use FileReader API to convert image to base64 for preview
- Hidden file input triggered by clicking the avatar
- Camera icon overlay always visible (small)
- Hover state shows semi-transparent overlay with "Upload Photo" text
- Optional: Allow clicking to change/remove image after upload

