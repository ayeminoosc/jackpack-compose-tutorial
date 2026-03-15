const chapter08 = {
    id: 8,
    title: "Data Layer & Networking",
    xp: 300,
    lessons: [
        {
            title: "Repository Pattern",
            content: `
                <h3>What is a Repository?</h3>
                <p>A Repository abstracts data sources and provides a clean API for data access.</p>
                
                <div class="highlight-box">
                    <pre><code>ViewModel → Repository → Data Sources (Remote/Local)</code></pre>
                </div>
                
                <h3>Repository Interface</h3>
                <pre><code>interface UserRepository {
    suspend fun getUser(id: String): Result&lt;User&gt;
    suspend fun updateUser(user: User): Result&lt;Unit&gt;
    fun observeUser(id: String): Flow&lt;User&gt;
}

class UserRepositoryImpl(
    private val remoteDataSource: UserRemoteDataSource,
    private val localDataSource: UserLocalDataSource
) : UserRepository {
    
    override suspend fun getUser(id: String): Result&lt;User&gt; {
        return try {
            val local = localDataSource.getUser(id)
            if (local != null) {
                Result.success(local)
            } else {
                val remote = remoteDataSource.getUser(id)
                localDataSource.saveUser(remote)
                Result.success(remote)
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    override fun observeUser(id: String): Flow&lt;User&gt; {
        return localDataSource.observeUser(id)
    }
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">💡</span>
                    <div class="tip-content">
                        <strong>Benefits:</strong>
                        <ul>
                            <li>Single source of truth</li>
                            <li>Easy to test (mock repository)</li>
                            <li>Can switch data sources</li>
                            <li>Caching strategy in one place</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            title: "Retrofit for Networking",
            content: `
                <h3>Setup Retrofit</h3>
                <pre><code>dependencies {
    implementation("com.squareup.retrofit2:retrofit:2.9.0")
    implementation("com.squareup.retrofit2:converter-gson:2.9.0")
    implementation("com.squareup.okhttp3:logging-interceptor:4.11.0")
}</code></pre>
                
                <h3>API Interface</h3>
                <pre><code>interface UserApi {
    @GET("users/{id}")
    suspend fun getUser(@Path("id") id: String): UserResponse
    
    @GET("users")
    suspend fun getUsers(): List&lt;UserResponse&gt;
    
    @POST("users")
    suspend fun createUser(@Body user: UserRequest): UserResponse
    
    @PUT("users/{id}")
    suspend fun updateUser(
        @Path("id") id: String,
        @Body user: UserRequest
    ): UserResponse
}</code></pre>
                
                <h3>Retrofit Instance</h3>
                <pre><code>object RetrofitClient {
    private const val BASE_URL = "https://api.example.com/"
    
    val api: UserApi by lazy {
        Retrofit.Builder()
            .baseUrl(BASE_URL)
            .addConverterFactory(GsonConverterFactory.create())
            .client(
                OkHttpClient.Builder()
                    .addInterceptor(HttpLoggingInterceptor().apply {
                        level = HttpLoggingInterceptor.Level.BODY
                    })
                    .build()
            )
            .build()
            .create(UserApi::class.java)
    }
}</code></pre>
                
                <h3>Remote Data Source</h3>
                <pre><code>class UserRemoteDataSource(
    private val api: UserApi
) {
    suspend fun getUser(id: String): User {
        return api.getUser(id).toDomain()
    }
    
    suspend fun updateUser(user: User): User {
        return api.updateUser(user.id, user.toRequest()).toDomain()
    }
}</code></pre>
            `
        },
        {
            title: "Room Database",
            content: `
                <h3>Setup Room</h3>
                <pre><code>dependencies {
    implementation("androidx.room:room-runtime:2.6.0")
    implementation("androidx.room:room-ktx:2.6.0")
    ksp("androidx.room:room-compiler:2.6.0")
}</code></pre>
                
                <h3>Entity</h3>
                <pre><code>@Entity(tableName = "users")
data class UserEntity(
    @PrimaryKey val id: String,
    val name: String,
    val email: String,
    val avatarUrl: String?,
    val createdAt: Long = System.currentTimeMillis()
)

fun UserEntity.toDomain() = User(id, name, email, avatarUrl)
fun User.toEntity() = UserEntity(id, name, email, avatarUrl)</code></pre>
                
                <h3>DAO</h3>
                <pre><code>@Dao
interface UserDao {
    @Query("SELECT * FROM users WHERE id = :id")
    suspend fun getUser(id: String): UserEntity?
    
    @Query("SELECT * FROM users")
    fun observeUsers(): Flow&lt;List&lt;UserEntity&gt;&gt;
    
    @Query("SELECT * FROM users WHERE id = :id")
    fun observeUser(id: String): Flow&lt;UserEntity?&gt;
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(user: UserEntity)
    
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(users: List&lt;UserEntity&gt;)
    
    @Delete
    suspend fun delete(user: UserEntity)
    
    @Query("DELETE FROM users WHERE id = :id")
    suspend fun deleteById(id: String)
}</code></pre>
                
                <h3>Database</h3>
                <pre><code>@Database(entities = [UserEntity::class], version = 1)
abstract class AppDatabase : RoomDatabase() {
    abstract fun userDao(): UserDao
}</code></pre>
            `
        },
        {
            title: "Offline-First Architecture",
            content: `
                <h3>Single Source of Truth</h3>
                <p>Local database is the source of truth for UI, remote syncs in background.</p>
                
                <pre><code>class OfflineFirstUserRepository(
    private val localDataSource: UserLocalDataSource,
    private val remoteDataSource: UserRemoteDataSource
) : UserRepository {
    
    // UI observes local database
    override fun observeUser(id: String): Flow&lt;User&gt; {
        // Trigger remote sync
        viewModelScope.launch {
            syncUser(id)
        }
        
        // Return local data
        return localDataSource.observeUser(id)
            .filterNotNull()
            .map { it.toDomain() }
    }
    
    private suspend fun syncUser(id: String) {
        try {
            val remoteUser = remoteDataSource.getUser(id)
            localDataSource.saveUser(remoteUser.toEntity())
        } catch (e: Exception) {
            // Keep local data, retry later
        }
    }
    
    override suspend fun refreshUser(id: String) {
        val remoteUser = remoteDataSource.getUser(id)
        localDataSource.saveUser(remoteUser.toEntity())
    }
}</code></pre>
                
                <h3>Sync Status</h3>
                <pre><code>@Entity(tableName = "users")
data class UserEntity(
    @PrimaryKey val id: String,
    val name: String,
    val email: String,
    val syncStatus: SyncStatus = SyncStatus.SYNCED
)

enum class SyncStatus {
    SYNCED,      // Synced with server
    PENDING,     // Needs sync
    FAILED       // Sync failed
}</code></pre>
                
                <div class="tip-box">
                    <span class="tip-icon">🔄</span>
                    <div class="tip-content">
                        <strong>Offline Support:</strong>
                        <p>Users can still use the app offline. Changes are queued and synced when connection is restored.</p>
                    </div>
                </div>
            `
        },
        {
            title: "DataStore for Preferences",
            content: `
                <h3>Preferences DataStore</h3>
                <pre><code>dependencies {
    implementation("androidx.datastore:datastore-preferences:1.0.0")
}

private val Context.dataStore: DataStore&lt;Preferences&gt; by preferencesDataStore("settings")

class SettingsManager(private val context: Context) {
    companion object {
        private val DARK_MODE_KEY = booleanPreferencesKey("dark_mode")
        private val NOTIFICATIONS_KEY = booleanPreferencesKey("notifications")
    }
    
    val settings: Flow&lt;Settings&gt; = context.dataStore.data
        .catch { exception ->
            if (exception is IOException) {
                emit(emptyPreferences())
            } else {
                throw exception
            }
        }
        .map { preferences ->
            Settings(
                darkMode = preferences[DARK_MODE_KEY] ?: false,
                notificationsEnabled = preferences[NOTIFICATIONS_KEY] ?: true
            )
        }
    
    suspend fun setDarkMode(enabled: Boolean) {
        context.dataStore.edit { preferences ->
            preferences[DARK_MODE_KEY] = enabled
        }
    }
    
    suspend fun setNotificationsEnabled(enabled: Boolean) {
        context.dataStore.edit { preferences ->
            preferences[NOTIFICATIONS_KEY] = enabled
        }
    }
}</code></pre>
                
                <h3>Proto DataStore</h3>
                <p>For complex objects, use Proto DataStore with protocol buffers:</p>
                
                <pre><code>// user_prefs.proto
syntax = "proto3";

option java_package = "com.example.datastore";

message UserPreferences {
    string user_id = 1;
    bool dark_mode = 2;
    int32 font_size = 3;
}</code></pre>
            `
        },
        {
            title: "Error Handling",
            content: `
                <h3>Result Wrapper</h3>
                <pre><code>sealed class Result&lt;out T&gt; {
    data class Success&lt;T&gt;(val data: T) : Result&lt;T&gt;()
    data class Error(val exception: Throwable) : Result&lt;Nothing&gt;()
    object Loading : Result&lt;Nothing&gt;()
    
    val isSuccess: Boolean get() = this is Success
    val isError: Boolean get() = this is Error
    val isLoading: Boolean get() = this is Loading
    
    fun getOrNull(): T? = when (this) {
        is Success -> data
        else -> null
    }
    
    fun getOrThrow(): T = when (this) {
        is Success -> data
        is Error -> throw exception
        is Loading -> throw IllegalStateException("Still loading")
    }
}

// Extension functions
inline fun &lt;T, R&gt; Result&lt;T&gt;.map(transform: (T) -> R): Result&lt;R&gt; {
    return when (this) {
        is Result.Success -> Result.Success(transform(data))
        is Result.Error -> this
        is Result.Loading -> this
    }
}</code></pre>
                
                <h3>Repository Error Handling</h3>
                <pre><code>override suspend fun getUser(id: String): Result&lt;User&gt; {
    return try {
        val user = api.getUser(id).toDomain()
        localDataSource.saveUser(user.toEntity())
        Result.Success(user)
    } catch (e: HttpException) {
        when (e.code()) {
            401 -> Result.Error(UnauthorizedException())
            404 -> Result.Error(NotFoundException("User not found"))
            500 -> Result.Error(ServerException())
            else -> Result.Error(e)
        }
    } catch (e: IOException) {
        Result.Error(NetworkException("No internet connection"))
    } catch (e: Exception) {
        Result.Error(e)
    }
}</code></pre>
            `
        }
    ],
    quiz: [
        {
            question: "What is the main purpose of the Repository pattern?",
            options: [
                "To create beautiful UI",
                "To abstract data sources and provide clean API",
                "To handle animations",
                "To manage navigation"
            ],
            correct: 1,
            explanation: "Repository abstracts data sources (remote, local) and provides a clean API for the ViewModel."
        },
        {
            question: "Which library is commonly used for REST API calls in Android?",
            options: ["Glide", "Retrofit", "Room", "DataStore"],
            correct: 1,
            explanation: "Retrofit is the standard HTTP client for Android, making REST API calls easy."
        },
        {
            question: "What is Room in Android?",
            options: [
                "A navigation library",
                "An animation library",
                "A SQLite database abstraction layer",
                "A networking library"
            ],
            correct: 2,
            explanation: "Room is a SQLite abstraction that provides compile-time verification and easy database operations."
        },
        {
            question: "In offline-first architecture, what is the source of truth for UI?",
            options: [
                "Remote server",
                "Local database",
                "SharedPreferences",
                "Memory cache"
            ],
            correct: 1,
            explanation: "In offline-first, local database is the source of truth. Remote data syncs to local, UI observes local."
        },
        {
            question: "What is DataStore used for?",
            options: [
                "Large file storage",
                "Simple key-value preferences and typed objects",
                "Image caching",
                "Network caching"
            ],
            correct: 1,
            explanation: "DataStore is the modern replacement for SharedPreferences, supporting key-value and typed objects."
        }
    ],
    exercises: [
        {
            type: "fill-blank",
            question: "Complete the Retrofit GET request:",
            code: `______("users/{id}")
suspend fun getUser(@Path("id") id: String): UserResponse`,
            blanks: ["@GET"],
            hints: ["This annotation marks a GET request"]
        },
        {
            type: "fill-blank",
            question: "Define a Room entity:",
            code: `@______(tableName = "users")
data class UserEntity(
    @PrimaryKey val id: String,
    val name: String
)`,
            blanks: ["Entity"],
            hints: ["This annotation marks a database table"]
        }
    ],
    codeChallenge: {
        title: "Build a Repository with Error Handling",
        description: "Create a complete repository implementation with proper error handling.",
        requirements: [
            "Create UserRepository interface",
            "Implement getUser with try-catch",
            "Handle network and server errors",
            "Return Result wrapper type",
            "Cache successful responses locally"
        ],
        starterCode: `import kotlinx.coroutines.flow.Flow

data class User(val id: String, val name: String, val email: String)

sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String) : Result<Nothing>()
}

interface UserApi {
    suspend fun getUser(id: String): User
}

interface UserDao {
    suspend fun getUser(id: String): User?
    suspend fun saveUser(user: User)
}

// TODO: Create UserRepository interface
// TODO: Create UserRepositoryImpl with error handling`,
        solution: `import kotlinx.coroutines.flow.Flow

data class User(val id: String, val name: String, val email: String)

sealed class Result&lt;out T&gt; {
    data class Success&lt;T&gt;(val data: T) : Result&lt;T&gt;()
    data class Error(val message: String) : Result&lt;Nothing&gt;()
}

interface UserApi {
    suspend fun getUser(id: String): User
}

interface UserDao {
    suspend fun getUser(id: String): User?
    suspend fun saveUser(user: User)
}

interface UserRepository {
    suspend fun getUser(id: String): Result&lt;User&gt;
    suspend fun refreshUser(id: String): Result&lt;User&gt;
}

class UserRepositoryImpl(
    private val api: UserApi,
    private val dao: UserDao
) : UserRepository {
    
    override suspend fun getUser(id: String): Result&lt;User&gt; {
        // Try local first
        val local = dao.getUser(id)
        if (local != null) {
            return Result.Success(local)
        }
        
        // Fetch from network
        return refreshUser(id)
    }
    
    override suspend fun refreshUser(id: String): Result&lt;User&gt; {
        return try {
            val user = api.getUser(id)
            dao.saveUser(user)
            Result.Success(user)
        } catch (e: Exception) {
            when (e) {
                is java.net.UnknownHostException -> 
                    Result.Error("No internet connection")
                is java.net.SocketTimeoutException -> 
                    Result.Error("Connection timeout")
                else -> 
                    Result.Error(e.message ?: "Unknown error")
            }
        }
    }
}`
    },
    badge: {
        icon: "💾",
        name: "Data Expert",
        description: "Mastered data layer architecture"
    }
};