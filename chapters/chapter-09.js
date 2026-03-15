const chapter09 = {
    id: 9,
    title: "Dependency Injection with Hilt",
    xp: 250,
    lessons: [
        {
            title: "What is Dependency Injection?",
            content: `
                <h3>The Problem</h3>
                <p>Without DI, classes create their own dependencies:</p>
                
                <pre><code>class UserRepository {
    private val api = RetrofitClient.api  // Creates its own dependency
    private val dao = AppDatabase.getInstance().userDao()
    
    suspend fun getUser(id: String) = api.getUser(id)
}</code></pre>
                
                <h3>The Solution</h3>
                <p>Dependencies are provided from outside:</p>
                
                <pre><code>class UserRepository(
    private val api: UserApi,      // Injected from outside
    private val dao: UserDao       // Injected from outside
) {
    suspend fun getUser(id: String) = api.getUser(id)
}</code></pre>
                
                <h3>Benefits</h3>
                <ul>
                    <li><strong>Testability:</strong> Easy to mock dependencies</li>
                    <li><strong>Flexibility:</strong> Change implementations without modifying code</li>
                    <li><strong>Separation:</strong> Classes don't know about dependency creation</li>
                    <li><strong>Reusability:</strong> Same instance can be shared</li>
                </ul>
                
                <div class="highlight-box">
                    <strong>Dependency Inversion Principle:</strong>
                    <p>High-level modules should not depend on low-level modules. Both should depend on abstractions.</p>
                </div>
            `
        },
        {
            title: "Hilt Setup",
            content: `
                <h3>Project Setup</h3>
                <pre><code>// Project build.gradle
plugins {
    id("com.google.dagger.hilt.android") version "2.48" apply false
}

// App build.gradle
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.dagger.hilt.android")
    id("com.google.devtools.ksp")
}

dependencies {
    implementation("com.google.dagger:hilt-android:2.48")
    ksp("com.google.dagger:hilt-compiler:2.48")
    
    // For ViewModel integration
    implementation("androidx.hilt:hilt-navigation-compose:1.1.0")
}</code></pre>
                
                <h3>Application Class</h3>
                <pre><code>@HiltAndroidApp
class MyApplication : Application()

// In AndroidManifest.xml
&lt;application
    android:name=".MyApplication"
    ...&gt;
&lt;/application&gt;</code></pre>
                
                <h3>Activity Setup</h3>
                <pre><code>@AndroidEntryPoint
class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MyAppTheme {
                AppNavigation()
            }
        }
    }
}</code></pre>
            `
        },
        {
            title: "Providing Dependencies",
            content: `
                <h3>@Inject Constructor</h3>
                <p>For classes you control, use constructor injection:</p>
                
                <pre><code>class UserRepository @Inject constructor(
    private val api: UserApi,
    private val dao: UserDao
) {
    suspend fun getUser(id: String) = api.getUser(id)
}

// Hilt can now create UserRepository
// because it knows how to create UserApi and UserDao</code></pre>
                
                <h3>@Module and @Provides</h3>
                <p>For third-party classes or interfaces:</p>
                
                <pre><code>@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {
    
    @Provides
    @Singleton
    fun provideOkHttpClient(): OkHttpClient {
        return OkHttpClient.Builder()
            .addInterceptor(HttpLoggingInterceptor().apply {
                level = HttpLoggingInterceptor.Level.BODY
            })
            .build()
    }
    
    @Provides
    @Singleton
    fun provideRetrofit(client: OkHttpClient): Retrofit {
        return Retrofit.Builder()
            .baseUrl("https://api.example.com/")
            .client(client)
            .addConverterFactory(GsonConverterFactory.create())
            .build()
    }
    
    @Provides
    @Singleton
    fun provideUserApi(retrofit: Retrofit): UserApi {
        return retrofit.create(UserApi::class.java)
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>When to use @Provides:</strong>
                        <p>When you can't use @Inject constructor (interfaces, third-party classes, or complex setup required).</p>
                    </div>
                </div>
            `
        },
        {
            title: "Hilt Components and Scopes",
            content: `
                <h3>Component Hierarchy</h3>
                <table class="comparison-table">
                    <tr><th>Component</th><th>Scope</th><th>Lifecycle</th></tr>
                    <tr><td>SingletonComponent</td><td>@Singleton</td><td>Application lifecycle</td></tr>
                    <tr><td>ViewModelComponent</td><td>@ViewModelScoped</td><td>ViewModel lifecycle</td></tr>
                    <tr><td>ActivityComponent</td><td>@ActivityScoped</td><td>Activity lifecycle</td></tr>
                </table>
                
                <h3>Database Module</h3>
                <pre><code>@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {
    
    @Provides
    @Singleton
    fun provideDatabase(@ApplicationContext context: Context): AppDatabase {
        return Room.databaseBuilder(
            context,
            AppDatabase::class.java,
            "app_database"
        ).build()
    }
    
    @Provides
    fun provideUserDao(database: AppDatabase): UserDao {
        return database.userDao()
    }
}</code></pre>
                
                <h3>Activity Scoped</h3>
                <pre><code>@Module
@InstallIn(ActivityComponent::class)
object ActivityModule {
    
    @Provides
    @ActivityScoped
    fun provideActivityDependency(): ActivityDependency {
        return ActivityDependency()
    }
}</code></pre>
            `
        },
        {
            title: "Hilt with ViewModel",
            content: `
                <h3>@HiltViewModel</h3>
                <pre><code>@HiltViewModel
class HomeViewModel @Inject constructor(
    private val repository: UserRepository,
    savedStateHandle: SavedStateHandle
) : ViewModel() {
    
    private val _state = MutableStateFlow(HomeState())
    val state: StateFlow&lt;HomeState&gt; = _state.asStateFlow()
    
    init {
        loadUsers()
    }
    
    private fun loadUsers() {
        viewModelScope.launch {
            repository.getUsers()
        }
    }
}</code></pre>
                
                <h3>Using in Compose</h3>
                <pre><code>@Composable
fun HomeScreen(
    viewModel: HomeViewModel = hiltViewModel()
) {
    val state by viewModel.state.collectAsState()
    
    // UI
    when {
        state.isLoading -> LoadingScreen()
        state.error != null -> ErrorScreen(state.error)
        else -> UserList(state.users)
    }
}</code></pre>
                
                <h3>ViewModel with Navigation Arguments</h3>
                <pre><code>// In NavHost
composable(
    route = "user/{userId}",
    arguments = listOf(navArgument("userId") { type = NavType.StringType })
) {
    UserScreen()
}

// ViewModel receives arguments
@HiltViewModel
class UserViewModel @Inject constructor(
    savedStateHandle: SavedStateHandle,
    private val repository: UserRepository
) : ViewModel() {
    val userId: String = savedStateHandle["userId"] ?: ""
    
    init {
        loadUser(userId)
    }
}</code></pre>
            `
        },
        {
            title: "Testing with Hilt",
            content: `
                <h3>Setup Testing</h3>
                <pre><code>dependencies {
    androidTestImplementation("com.google.dagger:hilt-android-testing:2.48")
    kspAndroidTest("com.google.dagger:hilt-compiler:2.48")
}</code></pre>
                
                <h3>Unit Tests</h3>
                <pre><code>@HiltAndroidTest
class UserRepositoryTest {
    
    @get:Rule
    var hiltRule = HiltAndroidRule(this)
    
    @Inject
    lateinit var repository: UserRepository
    
    @Before
    fun init() {
        hiltRule.inject()
    }
    
    @Test
    fun testGetUser() = runTest {
        val result = repository.getUser("123")
        assertTrue(result.isSuccess)
    }
}</code></pre>
                
                <h3>Replacing Dependencies for Tests</h3>
                <pre><code>@Module
@InstallIn(SingletonComponent::class)
object TestNetworkModule {
    
    @Provides
    @Singleton
    fun provideFakeUserApi(): UserApi {
        return FakeUserApi()
    }
}

@UninstallModules(NetworkModule::class)
@HiltAndroidTest
class UserViewModelTest {
    // Uses FakeUserApi instead of real one
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🧪</span>
                    <div class="tip-content">
                        <strong>Testing Benefits:</strong>
                        <p>Hilt makes it easy to swap real implementations with fakes/mocks for testing.</p>
                    </div>
                </div>
            `
        }
    ],
    quiz: [
        {
            question: "What annotation marks a class as injectable by Hilt?",
            options: ["@HiltInject", "@Inject", "@AutoInject", "@Dependency"],
            correct: 1,
            explanation: "@Inject constructor tells Hilt this class can be automatically instantiated."
        },
        {
            question: "When should you use @Provides instead of @Inject?",
            options: [
                "Always use @Provides",
                "For interfaces or third-party classes",
                "Only for ViewModels",
                "@Provides is deprecated"
            ],
            correct: 1,
            explanation: "Use @Provides in a Module when you can't use @Inject constructor (interfaces, third-party libs)."
        },
        {
            question: "What is @Singleton scope in Hilt?",
            options: [
                "Creates a new instance every time",
                "Creates only one instance for the entire application",
                "Only for ViewModels",
                "For testing only"
            ],
            correct: 1,
            explanation: "@Singleton creates a single instance shared throughout the application lifecycle."
        },
        {
            question: "How do you inject a ViewModel in Compose?",
            options: [
                "viewModel()",
                "hiltViewModel()",
                "injectViewModel()",
                "getViewModel()",
            ],
            correct: 1,
            explanation: "hiltViewModel() creates a Hilt-managed ViewModel in Compose."
        },
        {
            question: "What does @InstallIn(SingletonComponent::class) mean?",
            options: [
                "Install in all components",
                "The module is available at application level",
                "Install only for testing",
                "Install for activities only"
            ],
            correct: 1,
            explanation: "@InstallIn(SingletonComponent::class) makes the module's dependencies available at application level."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Mark a ViewModel as Hilt-injectable:",
            code: `@______
class UserViewModel @Inject constructor(
    private val repository: UserRepository
) : ViewModel()`,
            blanks: ["HiltViewModel"],
            hints: ["This annotation marks a ViewModel for Hilt"]
        },
        {
            type: "fill-blank",
            question: "Create a Hilt module:",
            code: `@Module
@______(SingletonComponent::class)
object NetworkModule {
    @Provides
    fun provideApi(): UserApi = retrofit.create(UserApi::class.java)
}`,
            blanks: ["InstallIn"],
            hints: ["This annotation specifies where the module is installed"]
        }
    ],
    codeChallenge: {
        title: "Build a Complete DI Setup",
        description: "Create a complete Hilt setup with modules for network and database.",
        requirements: [
            "Create NetworkModule with Retrofit setup",
            "Create DatabaseModule with Room setup",
            "Create UserRepository with @Inject constructor",
            "Create UserViewModel with @HiltViewModel",
            "Use proper scoping"
        ],
        starterCode: `import android.content.Context
import androidx.room.*
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import javax.inject.Singleton
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory

// TODO: Create NetworkModule with Retrofit
// TODO: Create DatabaseModule with Room
// TODO: Create UserRepository with @Inject
// TODO: Create UserViewModel with @HiltViewModel`,
        solution: `import android.content.Context
import androidx.room.*
import dagger.Module
import dagger.Provides
import dagger.hilt.InstallIn
import dagger.hilt.android.qualifiers.ApplicationContext
import dagger.hilt.android.lifecycle.HiltViewModel
import javax.inject.Singleton
import retrofit2.Retrofit
import retrofit2.converter.gson.GsonConverterFactory
import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch

// Network Module
@Module
@InstallIn(SingletonComponent::class)
object NetworkModule {
    
    @Provides
    @Singleton
    fun provideRetrofit(): Retrofit {
        return Retrofit.Builder()
            .baseUrl("https://api.example.com/")
            .addConverterFactory(GsonConverterFactory.create())
            .build()
    }
    
    @Provides
    @Singleton
    fun provideUserApi(retrofit: Retrofit): UserApi {
        return retrofit.create(UserApi::class.java)
    }
}

// Database Module
@Module
@InstallIn(SingletonComponent::class)
object DatabaseModule {
    
    @Provides
    @Singleton
    fun provideDatabase(@ApplicationContext context: Context): AppDatabase {
        return Room.databaseBuilder(
            context,
            AppDatabase::class.java,
            "app_database"
        ).build()
    }
    
    @Provides
    fun provideUserDao(database: AppDatabase): UserDao {
        return database.userDao()
    }
}

// Repository
class UserRepository @Inject constructor(
    private val api: UserApi,
    private val dao: UserDao
) {
    suspend fun getUser(id: String): Result<User> {
        return try {
            val user = api.getUser(id)
            dao.insert(user.toEntity())
            Result.success(user)
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
}

// ViewModel
@HiltViewModel
class UserViewModel @Inject constructor(
    private val repository: UserRepository
) : ViewModel() {
    
    private val _state = MutableStateFlow(UserState())
    val state: StateFlow&lt;UserState&gt; = _state
    
    fun loadUser(id: String) {
        viewModelScope.launch {
            _state.value = _state.value.copy(isLoading = true)
            repository.getUser(id)
            _state.value = _state.value.copy(isLoading = false)
        }
    }
}`
    },
    badge: {
        icon: "💉",
        name: "DI Master",
        description: "Mastered Dependency Injection"
    }
};