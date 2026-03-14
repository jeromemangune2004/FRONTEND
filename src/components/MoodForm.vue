<template>
  <div class="fb-body">
    <div class="fb-container">
      
      <div class="fb-card post-box">
        <div class="post-header">
          <div class="avatar">JM</div>
          <span class="placeholder-text">What's your mood, {{ name || 'Jerome' }}?</span>
        </div>
        
        <div class="post-inputs">
          <input 
            v-model="name" 
            class="fb-input-name" 
            placeholder="Your Full Name" 
          />
          <textarea 
            v-model="mood" 
            class="fb-textarea" 
            placeholder="Describe how you feel today..."
          ></textarea>
        </div>
        
        <div class="post-actions border-top">
          <button @click="submitMood" class="fb-post-btn">
            Post Mood
          </button>
        </div>
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>
      </div>

      <div class="fb-feed">
        <h3 class="feed-title">Recent Updates</h3>
        
        <div v-if="moods.length === 0" class="fb-card empty-state">
          No posts yet. Share your mood to start the conversation!
        </div>
        
        <div v-for="m in moods" :key="m.id" class="fb-card feed-item">
          <div class="feed-header">
            <div class="avatar small">
              {{ (m.username || 'U').charAt(0).toUpperCase() }}
            </div>
            <div class="user-info">
              <span class="user-name">{{ m.username }}</span>
              <span class="post-date">{{ formatDate(m.created_at) }} · 🌎</span>
            </div>
          </div>
          
          <div class="feed-content">
            <p>Feeling <span class="mood-highlight">{{ m.mood }}</span></p>
            
            <div v-if="m.ai_response" class="ai-comment-box">
              <div class="avatar x-small">🤖</div>
              <div class="comment-bubble">
                <span class="comment-user">System AI</span>
                <p>{{ m.ai_response }}</p>
              </div>
            </div>
          </div>
          
          <div class="feed-footer border-top">
            <div class="footer-btn">👍 Like</div>
            <div class="footer-btn">💬 Comment</div>
            <div class="footer-btn">➡️ Share</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script>
import api from "../services/api";

export default {
  data() {
    return {
      name: "",
      mood: "",
      moods: [],
      errorMessage: ""
    };
  },
  methods: {
    async submitMood() {
      // Basic validation
      if (!this.name || !this.mood) {
        this.errorMessage = "Please fill both fields before posting.";
        return;
      }

      try {
        // FIXED: Ginamit ang 'this.mood' at 'this.name' nang tama
        await api.post("/api/moods", { 
          username: this.name, 
          mood: this.mood 
        });
        
        // Reset fields after success
        this.name = "";
        this.mood = "";
        this.errorMessage = "";
        
        // Refresh the feed to show the new post
        this.loadMoods(); 
      } catch (err) {
        console.error("API Error:", err);
        this.errorMessage = "Connection error. Is the backend running?";
      }
    },
    async loadMoods() {
      try {
        const res = await api.get("/api/moods");
        this.moods = res.data;
      } catch (err) {
        console.error("Fetch Error:", err);
      }
    },
    formatDate(dateStr) {
      if (!dateStr) return "Just now";
      const date = new Date(dateStr);
      return date.toLocaleDateString() + " at " + date.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  },
  mounted() {
    this.loadMoods();
  }
};
</script>

<style scoped>
/* (All styles remain the same as your provided code) */
.fb-body { background-color: #f0f2f5; min-height: 100vh; padding: 20px 10px; font-family: Helvetica, Arial, sans-serif; }
.fb-container { max-width: 500px; margin: 0 auto; }
.fb-card { background: white; border-radius: 8px; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1); margin-bottom: 16px; padding: 12px 16px; }
.post-header { display: flex; align-items: center; gap: 10px; margin-bottom: 15px; }
.avatar { width: 40px; height: 40px; background: #1877f2; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; }
.avatar.small { width: 36px; height: 36px; font-size: 14px; }
.avatar.x-small { width: 28px; height: 28px; font-size: 12px; background: #65676b; }
.placeholder-text { color: #65676b; font-size: 17px; }
.fb-input-name { width: 100%; border: 1px solid #dddfe2; border-radius: 6px; padding: 10px; margin-bottom: 10px; font-size: 14px; box-sizing: border-box; }
.fb-textarea { width: 100%; border: 1px solid #dddfe2; border-radius: 6px; padding: 12px; font-size: 15px; min-height: 100px; resize: none; box-sizing: border-box; background: #f0f2f5; }
.fb-post-btn { width: 100%; background-color: #1877f2; color: white; border: none; border-radius: 6px; padding: 10px; font-weight: bold; font-size: 15px; cursor: pointer; }
.fb-post-btn:hover { background-color: #166fe5; }
.feed-title { font-size: 18px; color: #65676b; margin: 20px 0 10px 5px; }
.user-info { display: flex; flex-direction: column; }
.user-name { font-weight: bold; color: #050505; font-size: 15px; }
.post-date { font-size: 12px; color: #65676b; }
.feed-content { margin: 15px 0; font-size: 16px; color: #050505; line-height: 1.4; }
.mood-highlight { font-weight: bold; color: #1877f2; }
.ai-comment-box { display: flex; gap: 8px; margin-top: 15px; padding-left: 10px; }
.comment-bubble { background-color: #f0f2f5; padding: 8px 12px; border-radius: 18px; max-width: 85%; }
.comment-user { font-weight: bold; font-size: 13px; display: block; }
.comment-bubble p { margin: 2px 0 0 0; font-size: 14px; color: #050505; }
.border-top { border-top: 1px solid #ebedf0; padding-top: 10px; margin-top: 10px; }
.feed-footer { display: flex; justify-content: space-around; }
.footer-btn { color: #65676b; font-weight: 600; font-size: 14px; cursor: pointer; flex: 1; text-align: center; padding: 8px; border-radius: 4px; }
.footer-btn:hover { background-color: #f2f2f2; }
.error-msg { color: #f02849; font-size: 13px; text-align: center; margin-top: 10px; }
.empty-state { text-align: center; color: #65676b; padding: 40px 20px; }
</style>