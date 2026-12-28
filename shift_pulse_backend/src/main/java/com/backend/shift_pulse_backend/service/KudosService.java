package com.backend.shift_pulse_backend.service;

import com.backend.shift_pulse_backend.entity.Kudos;
import com.backend.shift_pulse_backend.repository.KudosRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class KudosService {
    @Autowired
    private KudosRepository kudosRepository;

    //create a kudo - give recognition form
    public Kudos createKudos(Kudos kudos) {
        try{
            return kudosRepository.save(kudos);
        } catch (Exception e) {
            throw new RuntimeException("Error creating kudos:  "+ e.getMessage());
        }
    }

    //get all the kudos
    public List<Kudos> getAllKudos() {
        try{
            return kudosRepository.findAll();
        } catch (RuntimeException e) {
            throw new RuntimeException("Error fetching list of kudos" + e.getMessage());
        }
    }

    //get kudos by ID
    public Kudos getKudosById (Long id) {
        try{
            return kudosRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Kudos with id " + id + " not found"));
        } catch (RuntimeException e) {
            throw new RuntimeException("Error fetching kudos" + e.getMessage());
        }
    }

    // Editing kudos would be redundent, rather create beacause that is all that is needed

    //Delete kudos
    public void deletKudos (Long id) {
        try{
            if (!kudosRepository.existsById(id)) {
                throw new RuntimeException("Kudos with id " + id + " not found");
            }
            kudosRepository.deleteById(id);
        } catch (RuntimeException e) {
        throw new RuntimeException("Error deleting kudos" + e.getMessage());}
    }
}
