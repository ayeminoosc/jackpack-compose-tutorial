const chapter03 = {
    id: 3,
    title: "State Management",
    xp: 200,
    lessons: [
        {
            title: "Understanding State",
            content: `
                <h3>What is State?</h3>
                <p>State is any value that can change over time and affects how your UI looks. In Compose, state is the heart of reactive UI.</p>
                
                <div class="highlight-box">
                    <strong>Core Concept:</strong>
                    <p><code>UI = f(state)</code> - Your UI is a function of your state. When state changes, Compose automatically updates the UI.</p>
                </div>
                
                <h3>State in Compose</h3>
                <pre><code>@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    
    Column {
        Text("Count: $count")
        Button(onClick = { count++ }) {
            Text("Add")
        }
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Key Points:</strong>
                        <ul>
                            <li><code>mutableStateOf</code> creates observable state</li>
                            <li><code>remember</code> preserves state across recompositions</li>
                            <li><code>by</code> delegate allows direct access to the value</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "Remember and MutableState",
            content: `
                <h3>The remember Function</h3>
                <p><code>remember</code> stores values in the composition and survives recomposition. Without it, your state would reset every time!</p>
                
                <pre><code>// Without remember - resets on every recomposition
var count = mutableStateOf(0)

// With remember - persists across recompositions
var count by remember { mutableStateOf(0) }</code></pre>
                
                <h3>State Types</h3>
                <pre><code>// Different state types
val state1 = mutableStateOf(0)           // Int
val state2 = mutableStateOf("")          // String
val state3 = mutableStateOf(listOf&lt;String&gt;())  // List
val state4 = mutableStateOf(User())      // Custom object

// Alternative syntax with destructuring
val (value, setValue) = remember { mutableStateOf(0) }</code></pre>
                
                <div class="highlight-box warning">
                    <strong>Important:</strong> <code>remember</code> only survives recomposition, NOT configuration changes. Use <code>rememberSaveable</code> for that!
                </div>
                
                <h3>rememberSaveable</h3>
                <pre><code>var count by rememberSaveable { mutableStateOf(0) }</code></pre>
                
                <p>This survives:</p>
                <ul>
                    <li>Screen rotation</li>
                    <li>Process death</li>
                    <li>Configuration changes</li>
                </ul>
            `
        },
        {
            title: "State Hoisting",
            content: `
                <h3>Moving State Up</h3>
                <p>State hoisting is a pattern where state is moved to the caller, making composables stateless and reusable.</p>
                
                <h3>Before State Hoisting (Stateful)</h3>
                <pre><code>@Composable
fun Counter() {
    var count by remember { mutableStateOf(0) }
    Button(onClick = { count++ }) {
        Text("Count: $count")
    }
}</code></pre>
                
                <h3>After State Hoisting (Stateless)</h3>
                <pre><code>@Composable
fun Counter(
    count: Int,
    onCountChange: (Int) -> Unit
) {
    Button(onClick = { onCountChange(count + 1) }) {
        Text("Count: $count")
    }
}

// Usage - state is now managed by parent
var count by remember { mutableStateOf(0) }
Counter(
    count = count,
    onCountChange = { count = it }
)</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🎯</span>
                    <div class="tip-content">
                        <strong>Benefits of State Hoisting:</strong>
                        <ul>
                            <li>Composables become stateless and reusable</li>
                            <li>Easier to test</li>
                            <li>State can be shared between composables</li>
                            <li>Single source of truth</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "State in ViewModels",
            content: `
                <h3>ViewModel Integration</h3>
                <p>For complex state management, use ViewModel with StateFlow.</p>
                
                <pre><code>class CounterViewModel : ViewModel() {
    private val _count = MutableStateFlow(0)
    val count: StateFlow&lt;Int&gt; = _count.asStateFlow()
    
    fun increment() {
        _count.value++
    }
    
    fun decrement() {
        _count.value--
    }
}

@Composable
fun CounterScreen(viewModel: CounterViewModel = viewModel()) {
    val count by viewModel.count.collectAsState()
    
    Column {
        Text("Count: $count")
        Row {
            Button(onClick = { viewModel.decrement() }) {
                Text("-")
            }
            Button(onClick = { viewModel.increment() }) {
                Text("+")
            }
        }
    }
}</code></pre>
                
                <div class="highlight-box success">
                    <strong>Best Practice:</strong> Use ViewModels for:
                    <ul>
                        <li>Business logic</li>
                        <li>Data from repositories</li>
                        <li>Complex UI state</li>
                        <li>State that survives configuration changes</li>
                    </ul>
                </div>
            `
        },
        {
            title: "Unidirectional Data Flow",
            content: `
                <h3>The UDF Pattern</h3>
                <p>Unidirectional Data Flow (UDF) is the recommended architecture for Compose apps.</p>
                
                <div class="highlight-box">
                    <pre><code>Event → ViewModel → State → UI → Event...</code></pre>
                </div>
                
                <h3>How it Works</h3>
                <ul>
                    <li><strong>UI</strong> sends events to ViewModel</li>
                    <li><strong>ViewModel</strong> processes events and updates state</li>
                    <li><strong>State</strong> flows down to UI</li>
                    <li><strong>UI</strong> re-renders based on new state</li>
                </ul>
                
                <pre><code>// UI State class
data class CounterState(
    val count: Int = 0,
    val isLoading: Boolean = false,
    val error: String? = null
)

// ViewModel with UDF
class CounterViewModel : ViewModel() {
    private val _state = MutableStateFlow(CounterState())
    val state: StateFlow&lt;CounterState&gt; = _state.asStateFlow()
    
    fun onIncrementClick() {
        _state.update { it.copy(count = it.count + 1) }
    }
    
    fun onDecrementClick() {
        _state.update { it.copy(count = it.count - 1) }
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Why UDF?</strong>
                        <p>Single source of truth, easier debugging, predictable state changes, and better testability.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Side Effects in Compose",
            content: `
                <h3>What are Side Effects?</h3>
                <p>Side effects are operations that happen outside the composable function scope, like network calls, database operations, or showing toasts.</p>
                
                <h3>LaunchedEffect</h3>
                <p>Run suspend functions when a key changes:</p>
                
                <pre><code>LaunchedEffect(userId) {
    // Runs when userId changes
    viewModel.loadUser(userId)
}</code></pre>
                
                <h3>SideEffect</h3>
                <p>Run code after every successful recomposition:</p>
                
                <pre><code>SideEffect {
    // Update non-Compose state
    analytics.trackScreen("Profile")
}</code></pre>
                
                <h3>DisposableEffect</h3>
                <p>Handle cleanup when the composable leaves the composition:</p>
                
                <pre><code>DisposableEffect(lifecycle) {
    val observer = LifecycleEventObserver { _, event ->
        // Handle lifecycle events
    }
    lifecycle.addObserver(observer)
    
    onDispose {
        lifecycle.removeObserver(observer)
    }
}</code></pre>
                
                <div class="highlight-box warning">
                    <strong>Never:</strong> Start side effects directly in the body of a composable function. Always use the appropriate effect handler.
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "What does 'remember' do in Compose?",
            options: [
                "Saves state to disk",
                "Stores values across recompositions",
                "Caches network requests",
                "Remembers user preferences"
            ],
            correct: 1,
            explanation: "remember stores values in the composition and keeps them across recompositions."
        },
        {
            question: "What is state hoisting?",
            options: [
                "Moving state to the cloud",
                "Moving state to the parent composable",
                "Deleting unused state",
                "Compressing state data"
            ],
            correct: 1,
            explanation: "State hoisting moves state up to the caller, making composables stateless and reusable."
        },
        {
            question: "Why would you use rememberSaveable instead of remember?",
            options: [
                "It's faster",
                "It survives configuration changes like screen rotation",
                "It saves to database",
                "It uses less memory"
            ],
            correct: 1,
            explanation: "rememberSaveable preserves state across configuration changes (like rotation)."
        },
        {
            question: "What is Unidirectional Data Flow?",
            options: [
                "Data flows in both directions",
                "State flows down, events flow up",
                "Only events flow down",
                "Data flows randomly"
            ],
            correct: 1,
            explanation: "In UDF, state flows down from ViewModel to UI, and events flow up from UI to ViewModel."
        },
        {
            question: "Which effect handler should you use for suspend functions?",
            options: ["SideEffect", "LaunchedEffect", "DisposableEffect", "CoroutineEffect"],
            correct: 1,
            explanation: "LaunchedEffect is designed for running suspend functions in Compose."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the state declaration:",
            code: `var count by ______ { mutableStateOf(0) }`,
            blanks: ["remember"],
            hints: ["This function preserves state across recompositions"]
        },
        {
            type: "fill-blank",
            question: "Fill in the StateFlow collection:",
            code: `val count by viewModel.count.______()
Text("Count: $count")`,
            blanks: ["collectAsState"],
            hints: ["This converts Flow to Compose state"]
        }
    ],
    codeChallenge: {
        title: "Build a Todo Item",
        description: "Create a composable that displays a todo item with a checkbox and text, using state hoisting.",
        requirements: [
            "Create a TodoItem composable with hoisted state",
            "Accept 'text' and 'completed' as parameters",
            "Accept 'onToggle' callback for checkbox clicks",
            "Show strikethrough text when completed",
            "Use Row layout with proper spacing"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp

@Composable
fun TodoItem(
    // TODO: Add parameters for hoisted state
) {
    // TODO: Implement the composable
}`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp

@Composable
fun TodoItem(
    text: String,
    completed: Boolean,
    onToggle: () -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(8.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        Checkbox(
            checked = completed,
            onCheckedChange = { onToggle() }
        )
        Text(
            text = text,
            textDecoration = if (completed) TextDecoration.LineThrough else null
        )
    }
}`
    },
    badge: {
        icon: "🎯",
        name: "State Champion",
        description: "Mastered state management in Compose"
    }
};