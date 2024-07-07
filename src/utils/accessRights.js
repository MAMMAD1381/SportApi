function isBlocked(user, resource){
  return user.role !== 'admin' && resource.isBlocked === true
}

function isAccepted(user, resource){
  return user.role === 'admin' || resource.isApproved === 'accepted'
}

module.exports = {isBlocked, isAccepted}