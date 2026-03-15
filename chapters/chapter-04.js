const chapter04 = {
    id: 4,
    title: "Material Components",
    xp: 200,
    lessons: [
        {
            title: "Buttons and Clickables",
            content: `
                <h3>Button Components</h3>
                <p>Compose Material 3 provides various button styles for different use cases.</p>
                
                <pre><code>// Standard button
Button(onClick = { }) {
    Text("Button")
}

// Outlined button
OutlinedButton(onClick = { }) {
    Text("Outlined")
}

// Text button
TextButton(onClick = { }) {
    Text("Text Button")
}

// Elevated button
ElevatedButton(onClick = { }) {
    Text("Elevated")
}

// Filled Tonal button
FilledTonalButton(onClick = { }) {
    Text("Tonal")
}</code></pre>
                
                <h3>Button with Icon</h3>
                <pre><code>Button(onClick = { }) {
    Icon(Icons.Default.Add, contentDescription = null)
    Spacer(Modifier.size(8.dp))
    Text("Add Item")
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>When to use each:</strong>
                        <ul>
                            <li><strong>Button:</strong> Primary actions</li>
                            <li><strong>OutlinedButton:</strong> Secondary actions</li>
                            <li><strong>TextButton:</strong> Low emphasis, dialog actions</li>
                            <li><strong>ElevatedButton:</strong> Stand out from surface</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "Text Fields",
            content: `
                <h3>Input Fields</h3>
                <p>Text fields allow users to input text. Compose provides several styles.</p>
                
                <pre><code>// Outlined text field
var text by remember { mutableStateOf("") }
OutlinedTextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Email") },
    placeholder = { Text("Enter your email") }
)

// Filled text field
TextField(
    value = text,
    onValueChange = { text = it },
    label = { Text("Email") }
)</code></pre>
                
                <h3>Text Field with Validation</h3>
                <pre><code>var email by remember { mutableStateOf("") }
var isError by remember { mutableStateOf(false) }

OutlinedTextField(
    value = email,
    onValueChange = { 
        email = it
        isError = !it.contains("@")
    },
    label = { Text("Email") },
    isError = isError,
    supportingText = {
        if (isError) Text("Invalid email format")
    },
    keyboardOptions = KeyboardOptions(
        keyboardType = KeyboardType.Email
    )
)</code></pre>
                
                <h3>Password Field</h3>
                <pre><code>var password by remember { mutableStateOf("") }
var passwordVisible by remember { mutableStateOf(false) }

OutlinedTextField(
    value = password,
    onValueChange = { password = it },
    label = { Text("Password") },
    visualTransformation = if (passwordVisible) 
        VisualTransformation.None 
    else 
        PasswordVisualTransformation(),
    trailingIcon = {
        IconButton(onClick = { passwordVisible = !passwordVisible }) {
            Icon(
                if (passwordVisible) Icons.Default.VisibilityOff 
                else Icons.Default.Visibility,
                "Toggle password visibility"
            )
        }
    }
)</code></pre>
            `
        },
        {
            title: "Cards and Containers",
            content: `
                <h3>Card Component</h3>
                <p>Cards contain content and actions about a single subject.</p>
                
                <pre><code>// Basic card
Card {
    Text("Card content", modifier = Modifier.padding(16.dp))
}

// Elevated card
ElevatedCard {
    Text("Elevated card")
}

// Outlined card
OutlinedCard {
    Text("Outlined card")
}</code></pre>
                
                <h3>Card with Content</h3>
                <pre><code>Card(
    modifier = Modifier
        .fillMaxWidth()
        .padding(16.dp),
    onClick = { /* Handle click */ }
) {
    Column(modifier = Modifier.padding(16.dp)) {
        Text(
            text = "Card Title",
            style = MaterialTheme.typography.headlineSmall
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = "Card description goes here.",
            style = MaterialTheme.typography.bodyMedium
        )
    }
}</code></pre>
                
                <h3>Surface</h3>
                <p>Surface is a fundamental container that provides background color and elevation.</p>
                
                <pre><code>Surface(
    modifier = Modifier.size(100.dp),
    color = MaterialTheme.colorScheme.primary,
    tonalElevation = 8.dp,
    shape = CircleShape
) {
    Box(contentAlignment = Alignment.Center) {
        Text("Content")
    }
}</code></pre>
            `
        },
        {
            title: "Icons and Images",
            content: `
                <h3>Icons</h3>
                <p>Icons provide visual context and improve usability.</p>
                
                <pre><code>// Material icons
Icon(
    imageVector = Icons.Default.Home,
    contentDescription = "Home",
    modifier = Modifier.size(24.dp)
)

// Tinted icon
Icon(
    imageVector = Icons.Default.Favorite,
    contentDescription = "Favorite",
    tint = Color.Red
)

// Icon button
IconButton(onClick = { }) {
    Icon(Icons.Default.Settings, "Settings")
}</code></pre>
                
                <h3>Images</h3>
                <pre><code>// Resource image
Image(
    painter = painterResource(R.drawable.photo),
    contentDescription = "Photo",
    modifier = Modifier.fillMaxWidth(),
    contentScale = ContentScale.Crop
)

// Network image (with Coil)
AsyncImage(
    model = "https://example.com/image.jpg",
    contentDescription = "Network image",
    modifier = Modifier.fillMaxWidth(),
    contentScale = ContentScale.Crop
)

// Circle image
Image(
    painter = painterResource(R.drawable.avatar),
    contentDescription = "Avatar",
    modifier = Modifier
        .size(80.dp)
        .clip(CircleShape)
)</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🎯</span>
                    <div class="tip-content">
                        <strong>Content Description:</strong>
                        <p>Always provide meaningful content descriptions for accessibility. Use null only for decorative icons.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Progress Indicators",
            content: `
                <h3>Circular Progress</h3>
                <pre><code>// Indeterminate (spinning)
CircularProgressIndicator()

// Determinate (percentage)
CircularProgressIndicator(
    progress = 0.75f,
    modifier = Modifier.size(48.dp)
)

// Custom colors
CircularProgressIndicator(
    color = MaterialTheme.colorScheme.secondary,
    strokeWidth = 4.dp
)</code></pre>
                
                <h3>Linear Progress</h3>
                <pre><code>// Indeterminate
LinearProgressIndicator(
    modifier = Modifier.fillMaxWidth()
)

// Determinate
LinearProgressIndicator(
    progress = 0.5f,
    modifier = Modifier.fillMaxWidth()
)</code></pre>
                
                <h3>Loading Overlay</h3>
                <pre><code>Box(modifier = Modifier.fillMaxSize()) {
    // Content
    Column { /* ... */ }
    
    // Loading overlay
    if (isLoading) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color.Black.copy(alpha = 0.5f)),
            contentAlignment = Alignment.Center
        ) {
            CircularProgressIndicator()
        }
    }
}</code></pre>
            `
        },
        {
            title: "Dialogs and Snackbars",
            content: `
                <h3>AlertDialog</h3>
                <pre><code>var showDialog by remember { mutableStateOf(false) }

if (showDialog) {
    AlertDialog(
        onDismissRequest = { showDialog = false },
        title = { Text("Delete Item") },
        text = { Text("Are you sure you want to delete this item?") },
        confirmButton = {
            TextButton(onClick = { 
                // Delete item
                showDialog = false 
            }) {
                Text("Delete")
            }
        },
        dismissButton = {
            TextButton(onClick = { showDialog = false }) {
                Text("Cancel")
            }
        }
    )
}</code></pre>
                
                <h3>Snackbar</h3>
                <pre><code>val snackbarHostState = remember { SnackbarHostState() }

Scaffold(
    snackbarHost = { 
        SnackbarHost(snackbarHostState) { data ->
            Snackbar(
                snackbarData = data,
                action = {
                    TextButton(onClick = { /* Handle action */ }) {
                        Text("Undo")
                    }
                }
            )
        }
    }
) { padding ->
    // Content
    Button(onClick = {
        scope.launch {
            snackbarHostState.showSnackbar("Item deleted")
        }
    }) {
        Text("Delete")
    }
}</code></pre>
                
                <div class="highlight-box">
                    <strong>When to use:</strong>
                    <ul>
                        <li><strong>AlertDialog:</strong> Critical decisions, confirmations</li>
                        <li><strong>Snackbar:</strong> Non-critical feedback, undo actions</li>
                    </ul>
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "Which button style is best for primary actions?",
            options: ["TextButton", "OutlinedButton", "Button", "IconButton"],
            correct: 2,
            explanation: "Button (filled) is the most prominent and should be used for primary actions."
        },
        {
            question: "How do you show a password field with toggle visibility?",
            options: [
                "Use SecureTextField",
                "Use OutlinedTextField with PasswordVisualTransformation",
                "Use HiddenTextField",
                "It's not possible in Compose"
            ],
            correct: 1,
            explanation: "Use OutlinedTextField with PasswordVisualTransformation and toggle it with visualTransformation parameter."
        },
        {
            question: "What's the difference between Card and ElevatedCard?",
            options: [
                "No difference",
                "ElevatedCard has shadow/elevation",
                "Card has shadow, ElevatedCard doesn't",
                "ElevatedCard is larger"
            ],
            correct: 1,
            explanation: "ElevatedCard has more elevation/shadow, making it appear lifted from the surface."
        },
        {
            question: "How do you make a circular image?",
            options: [
                "Use CircleImage composable",
                "Use .clip(CircleShape) modifier",
                "Set shape parameter in Image",
                "Use .circle() modifier"
            ],
            correct: 1,
            explanation: "Apply .clip(CircleShape) modifier to the Image to make it circular."
        },
        {
            question: "When should you use null for contentDescription?",
            options: [
                "Never",
                "For decorative images/icons",
                "For all images",
                "Only for network images"
            ],
            correct: 1,
            explanation: "Use null only for purely decorative elements that don't convey meaningful information."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the button with icon:",
            code: `Button(onClick = { }) {
    ______(Icons.Default.Add, null)
    Text("Add")
}`,
            blanks: ["Icon"],
            hints: ["This composable displays Material icons"]
        },
        {
            type: "fill-blank",
            question: "Create a circular progress indicator:",
            code: `______()
// Shows a spinning loader`,
            blanks: ["CircularProgressIndicator"],
            hints: ["This shows a circular loading indicator"]
        }
    ],
    codeChallenge: {
        title: "Build a Login Form",
        description: "Create a login form with email and password fields, validation, and a submit button.",
        requirements: [
            "Create email field with validation (must contain @)",
            "Create password field with visibility toggle",
            "Add error text when email is invalid",
            "Create a Button for login",
            "Use state hoisting pattern"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.*
import androidx.compose.ui.unit.dp

@Composable
fun LoginForm() {
    // TODO: Implement login form with:
    // - Email field with validation
    // - Password field with visibility toggle
    // - Login button
}`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.*
import androidx.compose.ui.unit.dp

@Composable
fun LoginForm() {
    var email by remember { mutableStateOf("") }
    var password by remember { mutableStateOf("") }
    var passwordVisible by remember { mutableStateOf(false) }
    var emailError by remember { mutableStateOf(false) }
    
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        OutlinedTextField(
            value = email,
            onValueChange = { 
                email = it
                emailError = it.isNotEmpty() && !it.contains("@")
            },
            label = { Text("Email") },
            isError = emailError,
            supportingText = if (emailError) {
                { Text("Invalid email format") }
            } else null,
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        
        OutlinedTextField(
            value = password,
            onValueChange = { password = it },
            label = { Text("Password") },
            visualTransformation = if (passwordVisible) 
                VisualTransformation.None 
            else 
                PasswordVisualTransformation(),
            trailingIcon = {
                IconButton(onClick = { passwordVisible = !passwordVisible }) {
                    Icon(
                        if (passwordVisible) Icons.Default.VisibilityOff 
                        else Icons.Default.Visibility,
                        "Toggle visibility"
                    )
                }
            },
            modifier = Modifier.fillMaxWidth(),
            singleLine = true
        )
        
        Button(
            onClick = { /* Handle login */ },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Login")
        }
    }
}`
    },
    badge: {
        icon: "🎨",
        name: "Component Creator",
        description: "Mastered Material components"
    }
};