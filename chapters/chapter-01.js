const chapter01 = {
    id: 1,
    title: "Introduction to Jetpack Compose",
    xp: 100,
    lessons: [
        {
            title: "What is Jetpack Compose?",
            content: `
                <h3>Welcome to the Future of Android UI!</h3>
                <p>Jetpack Compose is Android's modern toolkit for building native UI. It simplifies and accelerates UI development on Android with less code, powerful tools, and intuitive Kotlin APIs.</p>
                
                <div class="highlight-box">
                    <strong>Key Insight:</strong> Compose uses a declarative approach where you describe what your UI should look like for any given state, and the framework handles the rest!
                </div>
                
                <h3>Why Compose?</h3>
                <ul>
                    <li><strong>Less Code:</strong> Write significantly less code compared to XML layouts</li>
                    <li><strong>Intuitive:</strong> Just describe your UI, and Compose takes care of the rest</li>
                    <li><strong>Powerful:</strong> Create beautiful apps with direct access to Android platform APIs</li>
                    <li><strong>Compatible:</strong> Works with existing code and libraries</li>
                </ul>
                
                <table class="comparison-table">
                    <tr>
                        <th>Traditional (XML)</th>
                        <th>Jetpack Compose</th>
                    </tr>
                    <tr>
                        <td>XML files + Activity/Fragment</td>
                        <td>Kotlin functions</td>
                    </tr>
                    <tr>
                        <td>findViewById() or ViewBinding</td>
                        <td>Direct state access</td>
                    </tr>
                    <tr>
                        <td>Imperative updates</td>
                        <td>Declarative UI</td>
                    </tr>
                    <tr>
                        <td>Separate layout files</td>
                        <td>UI in your code</td>
                    </tr>
                </table>
            `
        },
        {
            title: "Your First Composable",
            content: `
                <h3>Composable Functions</h3>
                <p>In Compose, UI components are built using <strong>composable functions</strong> - functions annotated with <code>@Composable</code>.</p>
                
                <pre><code>@Composable
fun Greeting(name: String) {
    Text(text = "Hello, $name!")
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Pro Tip:</strong>
                        <p>Composable functions are the building blocks of Compose UI. They can be nested and combined to create complex UIs!</p>
                    </div>
                </div>
                
                <h3>Key Rules for Composables</h3>
                <ul>
                    <li>Must be annotated with <code>@Composable</code></li>
                    <li>Can only be called from other composable functions</li>
                    <li>Should be pure functions (same input = same output)</li>
                    <li>Can have parameters for customization</li>
                </ul>
                
                <div class="highlight-box warning">
                    <strong>Remember:</strong> Composable functions are stateless by default - they describe what the UI should look like, not how to change it!
                </div>
            `
        },
        {
            title: "Preview Your Composables",
            content: `
                <h3>Live Previews</h3>
                <p>One of Compose's best features is the ability to preview your composables directly in Android Studio without running the app!</p>
                
                <pre><code>@Preview(showBackground = true)
@Composable
fun GreetingPreview() {
    Greeting("Android")
}</code></pre>
                
                <h3>Preview Parameters</h3>
                <p>You can customize previews with various parameters:</p>
                
                <div class="interactive-demo">
                    <h4>Common Preview Options</h4>
                    <pre><code>@Preview(
    showBackground = true,
    backgroundColor = 0xFFCCCCCC.toLong(),
    widthDp = 320,
    heightDp = 640,
    name = "My Preview",
    group = "Screens",
    showSystemUi = true,
    apiLevel = 33
)
@Composable
fun MyPreview() {
    // Your composable here
}</code></pre>
                </div>
                
                <div class="tip-box">
                    <span class="tip-icon">🎯</span>
                    <div class="tip-content">
                        <strong>Best Practice:</strong>
                        <p>Create multiple preview functions to test different states of your composable (loading, error, success, etc.)</p>
                    </div>
                </div>
            `
        },
        {
            title: "Compose Mindset Shift",
            content: `
                <h3>Thinking Declaratively</h3>
                <p>The biggest change when learning Compose is shifting from <strong>imperative</strong> to <strong>declarative</strong> thinking.</p>
                
                <table class="comparison-table">
                    <tr>
                        <th>Imperative (Old Way)</th>
                        <th>Declarative (Compose)</th>
                    </tr>
                    <tr>
                        <td>Find the view</td>
                        <td>Describe the UI</td>
                    </tr>
                    <tr>
                        <td>Update the view</td>
                        <td>Update the state</td>
                    </tr>
                    <tr>
                        <td>Handle all edge cases manually</td>
                        <td>Let Compose handle updates</td>
                    </tr>
                </table>
                
                <h3>The Mental Model</h3>
                <div class="highlight-box success">
                    <strong>Think of UI as a function of state:</strong>
                    <p><code>UI = f(state)</code></p>
                    <p>When state changes, the UI automatically updates to reflect the new state!</p>
                </div>
                
                <h3>Example: Counter App</h3>
                <pre><code>// Declarative approach (Compose)
@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    
    Column {
        Text("Count: $count")
        Button(onClick = { count++ }) {
            Text("Increment")
        }
    }
}</code></pre>
            `
        },
        {
            title: "Setting Up Your Project",
            content: `
                <h3>Project Configuration</h3>
                <p>To use Jetpack Compose in your project, you need to configure your <code>build.gradle</code> files.</p>
                
                <h4>Project-level build.gradle:</h4>
                <pre><code>plugins {
    id("com.android.application") version "8.2.0" apply false
    id("org.jetbrains.kotlin.android") version "1.9.0" apply false
}</code></pre>
                
                <h4>App-level build.gradle:</h4>
                <pre><code>android {
    buildFeatures {
        compose = true
    }
    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.0"
    }
}

dependencies {
    implementation("androidx.compose.ui:ui:1.5.0")
    implementation("androidx.compose.material3:material3:1.1.2")
    implementation("androidx.compose.ui:ui-tooling-preview:1.5.0")
    debugImplementation("androidx.compose.ui:ui-tooling:1.5.0")
}</code></pre>
                
                <div class="highlight-box">
                    <strong>Note:</strong> Always check for the latest versions on the Android Developers website!
                </div>
            `
        },
        {
            title: "Composable Lifecycle",
            content: `
                <h3>Understanding Recomposition</h3>
                <p>Recomposition is the process of calling your composable functions again when data changes. Compose is smart about this!</p>
                
                <h3>Key Concepts</h3>
                <ul>
                    <li><strong>Initial Composition:</strong> First time Compose runs your composables</li>
                    <li><strong>Recomposition:</strong> Running composables again when state changes</li>
                    <li><strong>Smart Recomposition:</strong> Only recomposes what actually changed</li>
                </ul>
                
                <pre><code>@Composable
fun SmartRecomposition(name: String) {
    // This Text only recomposes when 'name' changes
    Text(text = "Hello $name")
    
    // This never recomposes (no state dependency)
    Text(text = "Static text")
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">⚡</span>
                    <div class="tip-content">
                        <strong>Performance Tip:</strong>
                        <p>Keep composables small and focused. This allows Compose to skip recomposition for parts that haven't changed!</p>
                    </div>
                </div>
                
                <h3>Stability</h3>
                <p>Compose tracks which values are "stable" to optimize recomposition:</p>
                <ul>
                    <li>Primitives (Int, String, etc.) are stable</li>
                    <li>Data classes with stable properties are stable</li>
                    <li>Classes marked with <code>@Immutable</code> are stable</li>
                </ul>
            `
        }
    ],
    quiz: [
        {
            question: "What annotation is used to mark a function as a composable?",
            options: ["@Composable", "@Compose", "@UI", "@AndroidComposable"],
            correct: 0,
            explanation: "The @Composable annotation is used to mark functions that define UI elements in Jetpack Compose."
        },
        {
            question: "In Compose, how does UI update when data changes?",
            options: [
                "You must manually call update() on each view",
                "You need to use notifyDataSetChanged()",
                "Compose automatically recomposes when state changes",
                "You have to invalidate the view hierarchy"
            ],
            correct: 2,
            explanation: "Compose uses a reactive model where the UI automatically updates (recomposes) when the underlying state changes."
        },
        {
            question: "What's the main difference between imperative and declarative UI?",
            options: [
                "Imperative is faster, declarative is slower",
                "Imperative describes HOW to build UI, declarative describes WHAT the UI should be",
                "Declarative requires more code than imperative",
                "There's no difference, they're the same thing"
            ],
            correct: 1,
            explanation: "Imperative UI describes step-by-step HOW to update the UI, while declarative UI describes WHAT the UI should look like for a given state."
        },
        {
            question: "What is recomposition in Compose?",
            options: [
                "Deleting and recreating the app",
                "Running composable functions again when state changes",
                "Compiling the code again",
                "Restarting the activity"
            ],
            correct: 1,
            explanation: "Recomposition is the process of calling your composable functions again when their input data changes."
        },
        {
            question: "Which annotation allows you to preview composables in Android Studio?",
            options: ["@Preview", "@Show", "@Display", "@PreviewComposable"],
            correct: 0,
            explanation: "@Preview annotation allows you to preview composables directly in Android Studio without running the app."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the code to create a simple composable function:",
            code: `______ Composable
fun MyGreeting(name: String) {
    Text(text = "Hello, $name!")
}`,
            blanks: ["@"],
            hints: ["What annotation marks a composable function?"]
        },
        {
            type: "fill-blank",
            question: "Fill in the preview annotation parameters:",
            code: `@Preview(
    ______ = true,
    name = "My Preview"
)
@Composable
fun MyComposablePreview() {
    Text("Hello")
}`,
            blanks: ["showBackground"],
            hints: ["This parameter shows a background behind the preview"]
        }
    ],
    codeChallenge: {
        title: "Create Your First Composable",
        description: "Create a simple composable function called 'WelcomeCard' that displays a greeting message inside a Card.",
        requirements: [
            "Create a @Composable function named 'WelcomeCard'",
            "Display 'Welcome to Compose!' text inside a Card",
            "Add padding of 16.dp to the Card",
            "Add padding of 16.dp to the Text inside the Card",
            "Use MaterialTheme for styling"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// TODO: Create your WelcomeCard composable here

@Composable
fun WelcomeCardPreview() {
    MaterialTheme {
        WelcomeCard()
    }
}`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

@Composable
fun WelcomeCard() {
    Card(
        modifier = Modifier.padding(16.dp)
    ) {
        Text(
            text = "Welcome to Compose!",
            modifier = Modifier.padding(16.dp)
        )
    }
}

@Composable
fun WelcomeCardPreview() {
    MaterialTheme {
        WelcomeCard()
    }
}`
    },
    badge: {
        icon: "🚀",
        name: "Compose Pioneer",
        description: "Completed Introduction to Jetpack Compose"
    }
};