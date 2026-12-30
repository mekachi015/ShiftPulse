package com.backend.shift_pulse_backend.service;

import com.backend.shift_pulse_backend.entity.Issue;
import com.backend.shift_pulse_backend.repository.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class IssueService {
    @Autowired
    private IssueRepository issueRepository;

    //create an issue
    public Issue createIssue(Issue issue){
        try{
            return issueRepository.save(issue);
        } catch (Exception e) {
            throw new RuntimeException("Error raising issue "  + e.getMessage());
        }
    }

    //get all issues
    public List<Issue> getAllIssues(){
        try{
            return issueRepository.findAll();
        } catch (Exception e){
            throw new RuntimeException("Error getting all issues" + e.getMessage());
        }
    }

    //get issue by id
    public Issue getIssueById(Long id){
        try{
            return issueRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Issue with id " + id + " does not exist"));
        }catch (Exception e){
            throw new RuntimeException("Error getting issue with id" + id + " "+ e.getMessage());
        }
    }


    //Delete issue using id
    public void deleteIssueById(Long id){
        try {
            if(!issueRepository.existsById(id)){
                throw new RuntimeException("Issue with id " + id + " does not exist");
            } else {
                issueRepository.deleteById(id);
            }
        } catch (Exception e) {
            throw new RuntimeException("Error deleting issue with id" + id + " "+ e.getMessage());
        }
    }
}
