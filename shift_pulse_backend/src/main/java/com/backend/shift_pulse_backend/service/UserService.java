package com.backend.shift_pulse_backend.service;

import com.backend.shift_pulse_backend.entity.User;
import com.backend.shift_pulse_backend.enums.StaffRole;
import com.backend.shift_pulse_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.security.Security;
import java.util.List;

@Service

public class UserService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    //create a new user
    public User createUser(User user){
        try{
//            user.setPassword(passwordEncoder.encode(user.getPassword()));
            user.setEmail(null);
            user.setPassword(null);
            user.setActivated(false);
            if (user.getStaffRole() == null) {
                // Unactivated accounts need a placeholder until activation saves the chosen role.
                user.setStaffRole(StaffRole.PROACTIVE);
            }
            return userRepository.save(user);
        } catch (Exception e){
            throw new RuntimeException("Error creating use" + e.getMessage());
        }
    }

    // gets all the users
    public List<User> getAllUsers() {
        try {
            return userRepository.findAll();
        } catch (RuntimeException e) {
            throw new RuntimeException("Error fetching users:" +e.getMessage());
        }
    }

    //get user by ID
    public User getUserById(Long id){
        try{
            return userRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("User with id " + id + " not found"));
        } catch (RuntimeException e) {
            throw new RuntimeException("Error fetching user with id " + id + "--" + e.getMessage());
        }
    }

    //Update user
    public User updateUser (Long id, User updateUser){
        try{
            User existingUser = getUserById(id);

            existingUser.setName(updateUser.getName());
            existingUser.setSurname(updateUser.getSurname());
            existingUser.setEmployeeNumber(updateUser.getEmployeeNumber());
            existingUser.setEmail(updateUser.getEmail());

            return userRepository.save(existingUser);
        } catch (RuntimeException e) {
            throw new RuntimeException("Error updating user:" + e.getMessage());
        }
    }

    //delete user
    public void deleteUserById(Long id){
        try{
            if(!userRepository.existsById(id)){
                throw new RuntimeException("User with id " + id + " not found");
            }
            userRepository.deleteById(id);
        } catch (RuntimeException e) {
            throw new RuntimeException("Error deleting user with id " + id + "--" + e.getMessage());
        }
    }
}
