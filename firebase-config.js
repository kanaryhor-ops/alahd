rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /groups/{g}/members/{uid} {
      allow read: if request.auth != null && request.auth.token.firebase.sign_in_provider != 'anonymous';
      allow write: if request.auth != null && request.auth.uid == uid
        && request.auth.token.firebase.sign_in_provider != 'anonymous'
        && request.resource.data.keys().hasOnly(['name','date','done','t'])
        && request.resource.data.name is string && request.resource.data.name.size() < 31;
    }
  }
}
