# Register Profile Photo Upload - Implementation TODO

## Step 1: Update Component Class ✅
- [x] Add `profileImage: string | null = null` property
- [x] Add `isHovering: boolean = false` property
- [x] Add `onFileSelected(event: Event)` method
- [x] Add `removeImage(event: Event)` method (not needed, click to replace)
- [x] Add `triggerFileInput()` method
- [x] Add `onMouseEnter()` and `onMouseLeave()` methods (combined with isHovering)

## Step 2: Add HTML Template for Profile Photo Upload ✅
- [x] Add hidden file input element
- [x] Add profile upload container at top of form
- [x] Add avatar circle with placeholder icon
- [x] Add camera overlay icon
- [x] Add hover overlay with "Upload Photo" text
- [x] Add image preview when selected

## Step 3: Add CSS Styles ✅
- [x] Add `.profile-upload-section` styles
- [x] Add `.profile-avatar` styles (120px circular)
- [x] Add `.avatar-placeholder` styles
- [x] Add `.avatar-image` styles
- [x] Add `.camera-overlay` styles
- [x] Add `.upload-overlay` styles
- [x] Add hover effects (scale, transitions)
- [x] Add responsive styles for mobile

## Step 5: Phone Number Field with Country Selector ✅
- [x] Add countries array with country codes, flags, patterns
- [x] Add countryCode and phone form controls
- [x] Add horizontal layout [Country Code dropdown] [Phone Input]
- [x] Add country flag + code in dropdown
- [x] Add phone validation based on selected country
- [x] Add helper text showing selected country
- [x] Add error message for invalid phone numbers
- [x] Combine country code + phone for form submission

