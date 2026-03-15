const chapter15 = {
    id: 15,
    title: "Best Practices & Production Tips",
    xp: 400,
    lessons: [
        {
            title: "Code Organization",
            content: `
                <h3>Project Structure</h3>
                <pre><code>app/
├── data/                    # Data layer
│   ├── remote/             # API, network
│   ├── local/              # Database, DataStore
│   └── repository/         # Repository implementations
├── domain/                  # Business logic
│   ├── model/              # Domain models
│   └── usecase/            # Use cases
├── presentation/            # UI layer
│   ├── screen/             # Screen composables
│   │   ├── home/
│   │   │   ├── HomeScreen.kt
│   │   │   ├── HomeViewModel.kt
│   │   │   └── HomeState.kt
│   │   └── profile/
│   ├── component/          # Shared components
│   ├── theme/              # App theme
│   └── navigation/         # Navigation setup
└── di/                      # Dependency injection
    └── AppModule.kt</code></pre>
                
                <h3>Screen Package Pattern</h3>
                <p>Group related files together:</p>
                <pre><code>// HomeScreen.kt
@Composable
fun HomeScreen(viewModel: HomeViewModel = hiltViewModel()) { }

// HomeViewModel.kt
@HiltViewModel
class HomeViewModel @Inject constructor() : ViewModel() { }

// HomeState.kt
data class HomeState(val items: List&lt;Item&gt; = emptyList())

// HomeEvent.kt
sealed class HomeEvent {
    object Load : HomeEvent()
}</code></pre>
            `
        },
        {
            title: "Naming Conventions",
            content: `
                <h3>Composables</h3>
                <ul>
                    <li>Screens: <code>XxxScreen</code> (e.g., <code>LoginScreen</code>)</li>
                    <li>Components: Noun (e.g., <code>UserCard</code>, <code>SearchBar</code>)</li>
                    <li>States: <code>XxxState</code> (e.g., <code>LoginState</code>)</li>
                    <li>Events: <code>XxxEvent</code> (e.g., <code>LoginEvent</code>)</li>
                    <li>ViewModels: <code>XxxViewModel</code> (e.g., <code>LoginViewModel</code>)</li>
                </ul>
                
                <h3>Modifiers</h3>
                <pre><code>// Extension functions for modifiers
fun Modifier.primaryButton(): Modifier = this
    .fillMaxWidth()
    .height(48.dp)

// Usage
Button(
    modifier = Modifier.primaryButton(),
    onClick = { }
) { Text("Submit") }</code></pre>
                
                <h3>Event Handlers</h3>
                <pre><code>// Use on prefix for callbacks
@Composable
fun UserCard(
    user: User,
    onUserClick: (User) -> Unit,
    onFollowClick: (String) -> Unit
) { }</code></pre>
            `
        },
        {
            title: "State Management Best Practices",
            content: `
                <h3>Hoist State Appropriately</h3>
                <pre><code>// Stateless composable - best for reusability
@Composable
fun SearchBar(
    query: String,
    onQueryChange: (String) -> Unit
) {
    OutlinedTextField(
        value = query,
        onValueChange = onQueryChange
    )
}

// Stateful wrapper for convenience
@Composable
fun rememberSearchState(): SearchState {
    return remember { SearchState() }
}

@Stable
class SearchState {
    var query by mutableStateOf("")
        private set
    
    fun onQueryChange(newQuery: String) {
        query = newQuery
    }
}</code></pre>
                
                <h3>ViewModel State Pattern</h3>
                <pre><code>// Single state object
data class ProfileState(
    val user: User? = null,
    val isLoading: Boolean = false,
    val error: String? = null
)

// Not multiple state flows
class ProfileViewModel : ViewModel() {
    // BAD
    val user = MutableStateFlow&lt;User?&gt;(null)
    val isLoading = MutableStateFlow(false)
    val error = MutableStateFlow&lt;String?&gt;(null)
    
    // GOOD
    private val _state = MutableStateFlow(ProfileState())
    val state: StateFlow&lt;ProfileState&gt; = _state.asStateFlow()
}</code></pre>
            `
        },
        {
            title: "Error Handling Patterns",
            content: `
                <h3>UI Error States</h3>
                <pre><code>data class UiState&lt;T&gt;(
    val data: T? = null,
    val isLoading: Boolean = false,
    val error: UiError? = null
)

sealed class UiError {
    data class Network(val message: String) : UiError()
    data class Server(val code: Int) : UiError()
    data class Validation(val field: String, val message: String) : UiError()
    object Unknown : UiError()
}

@Composable
fun Screen(state: UiState&lt;Data&gt;) {
    when {
        state.isLoading -> LoadingScreen()
        state.error != null -> ErrorScreen(state.error)
        state.data != null -> ContentScreen(state.data)
    }
}</code></pre>
                
                <h3>Error Recovery</h3>
                <pre><code>@Composable
fun ErrorScreen(error: UiError, onRetry: () -> Unit) {
    Column(
        modifier = Modifier.fillMaxSize(),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        when (error) {
            is UiError.Network -> {
                Icon(Icons.Default.WifiOff, "No internet")
                Text("No internet connection")
            }
            is UiError.Server -> {
                Icon(Icons.Default.Error, "Server error")
                Text("Server error (\${error.code})")
            }
            else -> {
                Text("Something went wrong")
            }
        }
        
        Spacer(modifier = Modifier.height(16.dp))
        
        Button(onClick = onRetry) {
            Text("Retry")
        }
    }
}</code></pre>
            `
        },
        {
            title: "Accessibility",
            content: `
                <h3>Content Descriptions</h3>
                <pre><code>// Always provide content descriptions
Icon(
    imageVector = Icons.Default.Favorite,
    contentDescription = "Add to favorites"
)

// Use null only for decorative elements
Icon(
    imageVector = Icons.Default.Decoration,
    contentDescription = null  // Decorative only
)</code></pre>
                
                <h3>Semantics</h3>
                <pre><code>Text(
    text = "Score: $score",
    modifier = Modifier.semantics {
        contentDescription = "Your score is $score points"
        // Custom accessibility actions
        customActions = listOf(
            CustomAccessibilityAction("Reset score") {
                onReset()
                true
            }
        )
    }
)

// Merge semantics for composite components
Row(modifier = Modifier.semantics(mergeDescendants = true)) {
    Icon(Icons.Default.Person, null)
    Text("John Doe")
}</code></pre>
                
                <h3>Focus Management</h3>
                <pre><code>val focusRequester = remember { FocusRequester() }

OutlinedTextField(
    value = text,
    onValueChange = { },
    modifier = Modifier.focusRequester(focusRequester)
)

// Request focus
LaunchedEffect(Unit) {
    focusRequester.requestFocus()
}</code></pre>
            `
        },
        {
            title: "Production Checklist",
            content: `
                <h3>Before Release</h3>
                
                <h4>Performance</h4>
                <ul>
                    <li>✅ Check recomposition counts with Layout Inspector</li>
                    <li>✅ Add keys to all LazyColumn items</li>
                    <li>✅ Use derivedStateOf for filtered/derived data</li>
                    <li>✅ Profile memory usage</li>
                </ul>
                
                <h4>Stability</h4>
                <ul>
                    <li>✅ Test rotation and process death</li>
                    <li>✅ Handle all error states</li>
                    <li>✅ Test offline scenarios</li>
                    <li>✅ Verify deep links work</li>
                </ul>
                
                <h4>Accessibility</h4>
                <ul>
                    <li>✅ Add content descriptions to all meaningful icons</li>
                    <li>✅ Test with TalkBack</li>
                    <li>✅ Ensure minimum touch target sizes (48dp)</li>
                    <li>✅ Test with font scaling enabled</li>
                </ul>
                
                <h4>UI/UX</h4>
                <ul>
                    <li>✅ Test dark mode</li>
                    <li>✅ Test on different screen sizes</li>
                    <li>✅ Test on tablets</li>
                    <li>✅ Verify loading states</li>
                    <li>✅ Test edge cases (empty lists, long text)</li>
                </ul>
                
                <h4>Code Quality</h4>
                <ul>
                    <li>✅ Run lint checks</li>
                    <li>✅ Review compose stability warnings</li>
                    <li>✅ Add unit tests for ViewModels</li>
                    <li>✅ Add UI tests for critical flows</li>
                </ul>
                
                <div class="highlight-box success">
                    <strong>Congratulations!</strong>
                    <p>You've completed the Jetpack Compose tutorial! You now have the knowledge to build production-quality Android apps with Compose.</p>
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "Where should screen-specific ViewModel and State files be placed?",
            options: [
                "In a shared components folder",
                "In the same package as the screen",
                "In a separate model package",
                "In the data layer"
            ],
            correct: 1,
            explanation: "Screen-specific files should be grouped together in the screen's package for better organization."
        },
        {
            question: "What naming convention should callback parameters use?",
            options: [
                "handle prefix (e.g., handleClick)",
                "on prefix (e.g., onClick)",
                "callback suffix (e.g., clickCallback)",
                "No specific convention"
            ],
            correct: 1,
            explanation: "Use on prefix (onClick, onUserSelect) for callback parameters in composables."
        },
        {
            question: "What should you provide for icons that convey meaning?",
            options: [
                "No content description needed",
                "Meaningful content description",
                "Empty string",
                "Icon name"
            ],
            correct: 1,
            explanation: "Icons that convey meaning must have a meaningful content description for accessibility."
        },
        {
            question: "What's the recommended state object pattern?",
            options: [
                "Multiple separate StateFlows",
                "Single state data class with all UI state",
                "Use LiveData everywhere",
                "No state objects needed"
            ],
            correct: 1,
            explanation: "Use a single state data class to hold all UI state, making it easier to manage and test."
        },
        {
            question: "What minimum touch target size should you ensure?",
            options: [
                "32dp",
                "40dp",
                "48dp",
                "56dp"
            ],
            correct: 2,
            explanation: "48dp is the minimum recommended touch target size for accessibility on Android."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Name the state class correctly:",
            code: `data class ______State(
    val user: User? = null,
    val isLoading: Boolean = false
)`,
            blanks: ["Profile"],
            hints: ["Prefix the State suffix with the screen name"]
        },
        {
            type: "fill-blank",
            question: "Add content description:",
            code: `Icon(
    Icons.Default.Settings,
    ______ = "Open settings"
)`,
            blanks: ["contentDescription"],
            hints: ["This parameter provides accessibility information"]
        }
    ],
    codeChallenge: {
        title: "Create Production-Ready Screen",
        description: "Build a complete profile screen following all best practices.",
        requirements: [
            "Follow naming conventions",
            "Use proper state management",
            "Handle loading and error states",
            "Add accessibility support",
            "Include proper error handling"
        ],
        starterCode: `import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

// TODO: Create ProfileState
// TODO: Create ProfileEvent sealed class
// TODO: Create ProfileViewModel
// TODO: Create ProfileScreen with loading, error, and content states
// TODO: Add accessibility`,
        solution: `import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Person
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

// State
data class ProfileState(
    val user: User? = null,
    val isLoading: Boolean = false,
    val error: String? = null
)

// Events
sealed class ProfileEvent {
    object LoadProfile : ProfileEvent()
    object Refresh : ProfileEvent()
    data class UpdateBio(val bio: String) : ProfileEvent()
}

// Domain Model
data class User(
    val id: String,
    val name: String,
    val email: String,
    val bio: String
)

// ViewModel
class ProfileViewModel : ViewModel() {
    private val _state = MutableStateFlow(ProfileState())
    val state: StateFlow&lt;ProfileState&gt; = _state.asStateFlow()
    
    fun onEvent(event: ProfileEvent) {
        when (event) {
            is ProfileEvent.LoadProfile -> loadProfile()
            is ProfileEvent.Refresh -> refreshProfile()
            is ProfileEvent.UpdateBio -> updateBio(event.bio)
        }
    }
    
    private fun loadProfile() {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, error = null) }
            // Simulate loading
            _state.update { 
                it.copy(
                    isLoading = false,
                    user = User("1", "John Doe", "john@example.com", "Android Developer")
                )
            }
        }
    }
    
    private fun refreshProfile() {
        loadProfile()
    }
    
    private fun updateBio(bio: String) {
        _state.update { state ->
            state.copy(user = state.user?.copy(bio = bio))
        }
    }
}

// Screen
@Composable
fun ProfileScreen(
    viewModel: ProfileViewModel = androidx.lifecycle.viewmodel.compose.viewModel()
) {
    val state by viewModel.state.collectAsState()
    
    LaunchedEffect(Unit) {
        viewModel.onEvent(ProfileEvent.LoadProfile)
    }
    
    when {
        state.isLoading -> {
            LoadingScreen()
        }
        state.error != null -> {
            ErrorScreen(
                error = state.error,
                onRetry = { viewModel.onEvent(ProfileEvent.Refresh) }
            )
        }
        state.user != null -> {
            ProfileContent(
                user = state.user,
                onRefresh = { viewModel.onEvent(ProfileEvent.Refresh) }
            )
        }
    }
}

@Composable
fun LoadingScreen() {
    Box(
        modifier = Modifier.fillMaxSize(),
        contentAlignment = Alignment.Center
    ) {
        CircularProgressIndicator()
    }
}

@Composable
fun ErrorScreen(error: String?, onRetry: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Text(
            text = error ?: "An error occurred",
            style = MaterialTheme.typography.bodyLarge
        )
        Spacer(modifier = Modifier.height(16.dp))
        Button(
            onClick = onRetry,
            modifier = Modifier.semantics { 
                contentDescription = "Retry loading profile" 
            }
        ) {
            Text("Retry")
        }
    }
}

@Composable
fun ProfileContent(
    user: User,
    onRefresh: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Icon(
            imageVector = Icons.Default.Person,
            contentDescription = "Profile picture",
            modifier = Modifier.size(80.dp)
        )
        Spacer(modifier = Modifier.height(16.dp))
        Text(
            text = user.name,
            style = MaterialTheme.typography.headlineMedium,
            modifier = Modifier.semantics { 
                contentDescription = "User name: \${user.name}" 
            }
        )
        Text(
            text = user.email,
            style = MaterialTheme.typography.bodyMedium
        )
        Spacer(modifier = Modifier.height(8.dp))
        Text(
            text = user.bio,
            style = MaterialTheme.typography.bodyLarge
        )
        Spacer(modifier = Modifier.height(16.dp))
        Button(onClick = onRefresh) {
            Text("Refresh")
        }
    }
}`
    },
    badge: {
        icon: "🏆",
        name: "Compose Master",
        description: "Completed all chapters and mastered Jetpack Compose!"
    }
};