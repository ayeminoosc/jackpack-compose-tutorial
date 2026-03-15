const chapter07 = {
    id: 7,
    title: "MVVM Architecture",
    xp: 300,
    lessons: [
        {
            title: "Understanding MVVM",
            content: `
                <h3>What is MVVM?</h3>
                <p>Model-View-ViewModel is an architectural pattern that separates concerns and makes your code more testable and maintainable.</p>
                
                <div class="highlight-box">
                    <pre><code>Model → ViewModel → View (Compose)</code></pre>
                </div>
                
                <h3>Components</h3>
                <ul>
                    <li><strong>Model:</strong> Data layer (repositories, data sources)</li>
                    <li><strong>View:</strong> UI layer (Composables) - observes state</li>
                    <li><strong>ViewModel:</strong> Business logic, transforms data, manages UI state</li>
                </ul>
                
                <h3>Data Flow</h3>
                <table class="comparison-table">
                    <tr><th>Direction</th><th>What Flows</th></tr>
                    <tr><td>Model → ViewModel</td><td>Raw data</td></tr>
                    <tr><td>ViewModel → View</td><td>UI State (StateFlow)</td></tr>
                    <tr><td>View → ViewModel</td><td>User events/actions</td></tr>
                    <tr><td>ViewModel → Model</td><td>Data requests</td></tr>
                </table>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Key Principle:</strong>
                        <p>View should never directly access the Model. All data flows through the ViewModel.</p>
                    </div>
                </div>
            `
        },
        {
            title: "ViewModel Basics",
            content: `
                <h3>Creating a ViewModel</h3>
                <pre><code>class HomeViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(HomeState())
    val uiState: StateFlow&lt;HomeState&gt; = _uiState.asStateFlow()
    
    fun onEvent(event: HomeEvent) {
        when (event) {
            is HomeEvent.LoadData -> loadData()
            is HomeEvent.Refresh -> refresh()
        }
    }
    
    private fun loadData() {
        viewModelScope.launch {
            _uiState.update { it.copy(isLoading = true) }
            // Load data
            _uiState.update { it.copy(isLoading = false, data = result) }
        }
    }
}

// UI State
data class HomeState(
    val isLoading: Boolean = false,
    val data: List&lt;Item&gt; = emptyList(),
    val error: String? = null
)

// Events
sealed class HomeEvent {
    object LoadData : HomeEvent()
    object Refresh : HomeEvent()
}</code></pre>
                
                <h3>Using ViewModel in Compose</h3>
                <pre><code>@Composable
fun HomeScreen(viewModel: HomeViewModel = viewModel()) {
    val uiState by viewModel.uiState.collectAsState()
    
    when {
        uiState.isLoading -> LoadingScreen()
        uiState.error != null -> ErrorScreen(uiState.error)
        else -> ContentScreen(uiState.data)
    }
}</code></pre>
            `
        },
        {
            title: "UI State Pattern",
            content: `
                <h3>Single State Object</h3>
                <p>All UI state should be in a single data class for consistency:</p>
                
                <pre><code>data class UserProfileState(
    val isLoading: Boolean = false,
    val user: User? = null,
    val posts: List&lt;Post&gt; = emptyList(),
    val error: String? = null,
    val isRefreshing: Boolean = false
)</code></pre>
                
                <h3>State Updates</h3>
                <pre><code>class ProfileViewModel : ViewModel() {
    private val _state = MutableStateFlow(UserProfileState())
    val state: StateFlow&lt;UserProfileState&gt; = _state.asStateFlow()
    
    fun loadUser(userId: String) {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true, error = null) }
            
            runCatching { repository.getUser(userId) }
                .onSuccess { user ->
                    _state.update { 
                        it.copy(isLoading = false, user = user)
                    }
                }
                .onFailure { exception ->
                    _state.update { 
                        it.copy(isLoading = false, error = exception.message)
                    }
                }
        }
    }
}</code></pre>
                
                <div class="highlight-box warning">
                    <strong>Never expose MutableStateFlow directly!</strong>
                    <p>Always expose as StateFlow to prevent external modifications.</p>
                </div>
            `
        },
        {
            title: "Handling Events",
            content: `
                <h3>Event Pattern</h3>
                <p>Use sealed classes for type-safe event handling:</p>
                
                <pre><code>sealed class ProfileEvent {
    data class LoadUser(val userId: String) : ProfileEvent()
    object Refresh : ProfileEvent()
    data class UpdateBio(val bio: String) : ProfileEvent()
    object Follow : ProfileEvent()
}

class ProfileViewModel : ViewModel() {
    fun onEvent(event: ProfileEvent) {
        when (event) {
            is ProfileEvent.LoadUser -> loadUser(event.userId)
            is ProfileEvent.Refresh -> refresh()
            is ProfileEvent.UpdateBio -> updateBio(event.bio)
            is ProfileEvent.Follow -> follow()
        }
    }
}

@Composable
fun ProfileScreen(viewModel: ProfileViewModel) {
    val state by viewModel.state.collectAsState()
    
    // UI triggers events
    LaunchedEffect(Unit) {
        viewModel.onEvent(ProfileEvent.LoadUser("123"))
    }
    
    Button(onClick = { viewModel.onEvent(ProfileEvent.Follow) }) {
        Text("Follow")
    }
}</code></pre>
                
                <h3>One-Time Events</h3>
                <p>For events that should happen once (navigation, toast, snackbar):</p>
                
                <pre><code>sealed class ProfileEffect {
    data class ShowToast(val message: String) : ProfileEffect()
    data class NavigateToEdit(val userId: String) : ProfileEffect()
}

class ProfileViewModel : ViewModel() {
    private val _effects = Channel&lt;ProfileEffect&gt;()
    val effects = _effects.receiveAsFlow()
    
    private fun sendEffect(effect: ProfileEffect) {
        viewModelScope.launch {
            _effects.send(effect)
        }
    }
}

@Composable
fun ProfileScreen(viewModel: ProfileViewModel) {
    val snackbarHostState = remember { SnackbarHostState() }
    
    LaunchedEffect(Unit) {
        viewModel.effects.collect { effect ->
            when (effect) {
                is ProfileEffect.ShowToast -> {
                    snackbarHostState.showSnackbar(effect.message)
                }
                is ProfileEffect.NavigateToEdit -> {
                    navController.navigate("edit/\${effect.userId}")
                }
            }
        }
    }
}</code></pre>
            `
        },
        {
            title: "ViewModel with SavedStateHandle",
            content: `
                <h3>Persisting State</h3>
                <p>SavedStateHandle survives process death:</p>
                
                <pre><code>class DetailViewModel(
    savedStateHandle: SavedStateHandle
) : ViewModel() {
    // Get argument from navigation
    val itemId: String = savedStateHandle["itemId"] ?: ""
    
    // Save and restore state
    private var savedQuery by savedStateHandle.saveable { mutableStateOf("") }
    
    init {
        loadItem(itemId)
    }
}

// With Hilt
@HiltViewModel
class DetailViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val repository: ItemRepository
) : ViewModel() {
    val itemId: String = savedStateHandle["itemId"] ?: ""
}</code></pre>
                
                <h3>When to Use SavedStateHandle</h3>
                <ul>
                    <li>Navigation arguments</li>
                    <li>Search query text</li>
                    <li>Scroll position</li>
                    <li>Form input state</li>
                </ul>
                
                <div class="tip-box">
                    <span class="tip-icon">💾</span>
                    <div class="tip-content">
                        <strong>Process Death:</strong>
                        <p>Android may kill your app in the background. SavedStateHandle ensures state is restored when the user returns.</p>
                    </div>
                </div>
            `
        },
        {
            title: "Testing ViewModels",
            content: `
                <h3>Unit Testing ViewModel</h3>
                <pre><code>class ProfileViewModelTest {
    @get:Rule
    val dispatcherRule = StandardTestDispatcher()
    
    private lateinit var viewModel: ProfileViewModel
    private val repository = mockk&lt;UserRepository&gt;()
    
    @Before
    fun setup() {
        viewModel = ProfileViewModel(repository)
    }
    
    @Test
    fun \`loadUser updates state with user data\`() = runTest {
        // Given
        val user = User(id = "1", name = "John")
        coEvery { repository.getUser("1") } returns user
        
        // When
        viewModel.onEvent(ProfileEvent.LoadUser("1"))
        advanceUntilIdle()
        
        // Then
        val state = viewModel.state.value
        assertEquals(user, state.user)
        assertFalse(state.isLoading)
    }
    
    @Test
    fun \`loadUser sets error on failure\`() = runTest {
        // Given
        coEvery { repository.getUser("1") } throws Exception("Network error")
        
        // When
        viewModel.onEvent(ProfileEvent.LoadUser("1"))
        advanceUntilIdle()
        
        // Then
        val state = viewModel.state.value
        assertEquals("Network error", state.error)
        assertFalse(state.isLoading)
    }
}</code></pre>
                
                <h3>Testing Turbine for Flows</h3>
                <pre><code>@Test
fun \`effects emit correct navigation event\`() = runTest {
    viewModel.onEvent(ProfileEvent.NavigateToEdit("123"))
    
    viewModel.effects.test {
        assertEquals(
            ProfileEffect.NavigateToEdit("123"),
            awaitItem()
        )
    }
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "What does MVVM stand for?",
            options: [
                "Model-View-ViewManager",
                "Model-View-ViewModel",
                "Mobile-View-ViewModel",
                "Model-Visual-ViewModel"
            ],
            correct: 1,
            explanation: "MVVM stands for Model-View-ViewModel, an architectural pattern for separating concerns."
        },
        {
            question: "Why should ViewModel expose StateFlow instead of MutableStateFlow?",
            options: [
                "StateFlow is faster",
                "To prevent external modifications",
                "MutableStateFlow is deprecated",
                "StateFlow has more features"
            ],
            correct: 1,
            explanation: "Exposing StateFlow prevents external classes from modifying the state, maintaining encapsulation."
        },
        {
            question: "What is the purpose of sealed classes for events?",
            options: [
                "Better performance",
                "Type-safe event handling with exhaustive when blocks",
                "Easier serialization",
                "Network optimization"
            ],
            correct: 1,
            explanation: "Sealed classes provide type-safe event handling and ensure exhaustive when blocks at compile time."
        },
        {
            question: "When should you use SavedStateHandle?",
            options: [
                "Only for network data",
                "To persist state across process death",
                "For database operations",
                "For image caching"
            ],
            correct: 1,
            explanation: "SavedStateHandle persists state across process death, ensuring data is restored when the app is recreated."
        },
        {
            question: "How should you handle one-time events like navigation?",
            options: [
                "Store in StateFlow",
                "Use Channel with receiveAsFlow()",
                "Store in SharedPreferences",
                "Use a global variable"
            ],
            correct: 1,
            explanation: "Channel with receiveAsFlow() ensures events are consumed only once, preventing duplicate navigation."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the ViewModel declaration:",
            code: `class HomeViewModel : ______() {
    val state = MutableStateFlow(HomeState())
}`,
            blanks: ["ViewModel"],
            hints: ["This class is part of androidx.lifecycle"]
        },
        {
            type: "fill-blank",
            question: "Expose MutableStateFlow as immutable:",
            code: `private val _state = MutableStateFlow(State())
val state: ______&lt;State&gt; = _state.asStateFlow()`,
            blanks: ["StateFlow"],
            hints: ["This is the read-only version of MutableStateFlow"]
        }
    ],
    codeChallenge: {
        title: "Build a Complete MVVM Setup",
        description: "Create a complete MVVM structure for a Todo app with proper state management.",
        requirements: [
            "Create TodoState data class with items, loading, error",
            "Create TodoEvent sealed class with Add, Delete, Toggle events",
            "Create TodoViewModel with state and event handling",
            "Implement addItem, deleteItem, toggleItem functions",
            "Use viewModelScope for coroutines"
        ],
        starterCode: `import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch

data class TodoItem(val id: Int, val title: String, val isDone: Boolean)
data class TodoState(
    val items: List<TodoItem> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

// TODO: Create TodoEvent sealed class

// TODO: Create TodoViewModel with state management`,
        solution: `import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch

data class TodoItem(val id: Int, val title: String, val isDone: Boolean)
data class TodoState(
    val items: List<TodoItem> = emptyList(),
    val isLoading: Boolean = false,
    val error: String? = null
)

sealed class TodoEvent {
    data class AddItem(val title: String) : TodoEvent()
    data class DeleteItem(val id: Int) : TodoEvent()
    data class ToggleItem(val id: Int) : TodoEvent()
    object LoadItems : TodoEvent()
}

class TodoViewModel : ViewModel() {
    private val _state = MutableStateFlow(TodoState())
    val state: StateFlow&lt;TodoState&gt; = _state.asStateFlow()
    
    private var nextId = 1
    
    fun onEvent(event: TodoEvent) {
        when (event) {
            is TodoEvent.AddItem -> addItem(event.title)
            is TodoEvent.DeleteItem -> deleteItem(event.id)
            is TodoEvent.ToggleItem -> toggleItem(event.id)
            is TodoEvent.LoadItems -> loadItems()
        }
    }
    
    private fun addItem(title: String) {
        val newItem = TodoItem(
            id = nextId++,
            title = title,
            isDone = false
        )
        _state.update { it.copy(items = it.items + newItem) }
    }
    
    private fun deleteItem(id: Int) {
        _state.update { it.copy(items = it.items.filter { item -> item.id != id }) }
    }
    
    private fun toggleItem(id: Int) {
        _state.update { state ->
            state.copy(
                items = state.items.map { item ->
                    if (item.id == id) item.copy(isDone = !item.isDone)
                    else item
                }
            )
        }
    }
    
    private fun loadItems() {
        viewModelScope.launch {
            _state.update { it.copy(isLoading = true) }
            // Simulate loading
            _state.update { it.copy(isLoading = false) }
        }
    }
}`
    },
    badge: {
        icon: "🏛️",
        name: "Architect",
        description: "Mastered MVVM architecture"
    }
};